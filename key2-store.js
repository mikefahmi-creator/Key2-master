/* Key2 storage (Oct 25 2026).
   The browser's localStorage holds only about 5 MB per site, and Key2 keeps all of a person's data there, so a growing
   Key2 (and Key2Circle switching) eventually ran out of room. This moves Key2's large items into IndexedDB (the phone's
   much larger browser storage) without changing any Key2 code:
   - every value over 64 KB, plus key2State / key2OwnStateV1 / key2CircleViewStateV1 / pending analysis requests,
     lives in IndexedDB "key2-store" instead of localStorage;
   - localStorage.getItem / setItem / removeItem / key / length keep working exactly as before for all Key2 code
     (reads come from an in-memory copy loaded before Key2 starts; writes go to IndexedDB right away);
   - the first time it runs, existing large items are copied to IndexedDB, read back to verify, and only then removed
     from localStorage. Nothing is deleted unless the copy is verified. */
(function(){
"use strict";
if(window.__k2Store)return;
var DB="key2-store",ST="kv",FLAG="key2StorageV2",BIG=65536;
var nat={get:Storage.prototype.getItem,set:Storage.prototype.setItem,rem:Storage.prototype.removeItem,key:Storage.prototype.key,clear:Storage.prototype.clear,
  len:Object.getOwnPropertyDescriptor(Storage.prototype,"length")};
function routed(k,v){k=String(k);return k==="key2State"||k==="key2OwnStateV1"||k==="key2CircleViewStateV1"||k.indexOf("key2PendingAnalysisReqV1:")===0||(v!=null&&String(v).length>BIG)}
var cache=null,db=null,ready=false,failed=false;
function openDb(){return new Promise(function(res,rej){var r;try{r=indexedDB.open(DB,1)}catch(e){rej(e);return}
  r.onupgradeneeded=function(){if(!r.result.objectStoreNames.contains(ST))r.result.createObjectStore(ST)};
  r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)};r.onblocked=function(){rej(new Error("blocked"))}})}
function tx(mode,fn){return new Promise(function(res,rej){var t=db.transaction(ST,mode),os=t.objectStore(ST),out,q=fn(os);if(q)q.onsuccess=function(){out=q.result};
  t.oncomplete=function(){res(out)};t.onerror=t.onabort=function(){rej(t.error)}})}
function readAll(){return new Promise(function(res,rej){var out={},t=db.transaction(ST,"readonly"),c=t.objectStore(ST).openCursor();
  c.onsuccess=function(){var cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue()}};t.oncomplete=function(){res(out)};t.onerror=t.onabort=function(){rej(t.error)}})}
var LSREF=null;try{LSREF=window.localStorage}catch(_e){}
function isLocal(s){return s===LSREF}
function nativeKeys(s){var n=nat.len.get.call(s),out=[];for(var i=0;i<n;i++){var k=nat.key.call(s,i);if(k!=null)out.push(k)}return out}
/* writes: applied to the in-memory copy at once, then saved to IndexedDB in order */
var pending=[];
function track(p){pending.push(p);p.then(function(){pending.splice(pending.indexOf(p),1)},function(){pending.splice(pending.indexOf(p),1)});return p}
function put(k,v){cache[k]=v;track(tx("readwrite",function(os){return os.put(v,k)}).catch(function(e){console.error("Key2 storage write failed",k,e);
  try{nat.set.call(window.localStorage,k,v)}catch(_x){}}))}
function del(k){if(!(k in cache))return;delete cache[k];track(tx("readwrite",function(os){return os.delete(k)}).catch(function(e){console.error("Key2 storage delete failed",k,e)}))}
/* wait until every save has reached the phone's storage (used before Key2 reloads itself) */
function flush(){var all=pending.slice();if(!all.length)return Promise.resolve();return timeout(Promise.all(all),8000).catch(function(){})}
function install(){
  Storage.prototype.getItem=function(k){if(isLocal(this)&&cache){k=String(k);if(Object.prototype.hasOwnProperty.call(cache,k))return cache[k]}return nat.get.call(this,k)};
  Storage.prototype.setItem=function(k,v){if(!isLocal(this)||!cache)return nat.set.call(this,k,v);k=String(k);v=String(v);
    if(routed(k,v)||Object.prototype.hasOwnProperty.call(cache,k)&&routed(k,null)){put(k,v);try{nat.rem.call(this,k)}catch(_e){}return}
    nat.set.call(this,k,v);del(k)};
  Storage.prototype.removeItem=function(k){if(isLocal(this)&&cache){k=String(k);del(k)}return nat.rem.call(this,k)};
  Storage.prototype.clear=function(){if(isLocal(this)&&cache){Object.keys(cache).forEach(del)}return nat.clear.call(this)};
  Storage.prototype.key=function(i){if(!isLocal(this)||!cache)return nat.key.call(this,i);var all=nativeKeys(this);Object.keys(cache).forEach(function(k){if(all.indexOf(k)<0)all.push(k)});return i>=0&&i<all.length?all[i]:null};
  Object.defineProperty(Storage.prototype,"length",{configurable:true,enumerable:true,get:function(){if(!isLocal(this)||!cache)return nat.len.get.call(this);
    var all=nativeKeys(this),n=all.length;Object.keys(cache).forEach(function(k){if(all.indexOf(k)<0)n++});return n}});
}
/* first run (and every start): move large items out of localStorage, verified copy first */
function migrate(){var ls=window.localStorage,keys=nativeKeys(ls),moves=[];
  keys.forEach(function(k){var v=nat.get.call(ls,k);if(v!=null&&routed(k,v))moves.push([k,v])});
  if(!moves.length)return Promise.resolve(0);
  return tx("readwrite",function(os){moves.forEach(function(m){os.put(m[1],m[0])});return null}).then(readAll).then(function(all){var n=0;
      moves.forEach(function(m){if(all[m[0]]===m[1]){cache[m[0]]=m[1];try{nat.rem.call(ls,m[0])}catch(_e){}n++}});return n})}
function timeout(p,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error("timeout"))},ms);p.then(function(v){clearTimeout(t);res(v)},function(e){clearTimeout(t);rej(e)})})}
/* called by the Key2 start page before Key2 opens */
window.__k2StorePreload=function(){
  if(ready)return Promise.resolve(true);
  if(!window.indexedDB){failed=true;return Promise.resolve(false)}
  return timeout(openDb().then(function(d){db=d;return readAll()}).then(function(all){cache=all||{};install();ready=true;
      return migrate()}).then(function(){try{nat.set.call(window.localStorage,FLAG,"idb")}catch(_e){}return true}),8000)
    .catch(function(e){console.error("Key2 storage could not open",e);failed=true;
      /* items already moved live only in IndexedDB: Key2 must not start without them */
      var moved=false;try{moved=nat.get.call(window.localStorage,FLAG)==="idb"}catch(_e){}
      if(moved)throw e;return false})};
window.__k2Reload=function(){flush().then(function(){location.reload()})};
window.__k2Store={ready:function(){return ready},failed:function(){return failed},flush:flush,
  usage:function(){var rows=[];try{Object.keys(cache||{}).forEach(function(k){rows.push([k,String(cache[k]).length,"IndexedDB"])});
    nativeKeys(window.localStorage).forEach(function(k){rows.push([k,String(nat.get.call(window.localStorage,k)||"").length,"localStorage"])})}catch(_e){}
    rows.sort(function(a,b){return b[1]-a[1]});return rows}};
})();
