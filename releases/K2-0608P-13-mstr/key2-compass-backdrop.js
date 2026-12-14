/* Key2 Home compass: still backdrop picture (pastel shapes) in the compass picture area, in place of the moving network.
   Also: blue needle, Plan / Projection lines around the hub. */
(function(){
"use strict";
if(window.__k2CompassBackdrop)return;window.__k2CompassBackdrop=true;
var NS="http://www.w3.org/2000/svg";
var BACKDROP=(function(){var s=document.currentScript&&document.currentScript.src||"";return s.replace(/key2-compass-backdrop\.js.*$/,"")+"key2-compass-backdrop.webp?v=K2-0853P-31-mstr-visual-fix"})();
var layer=null,cx=160,cy=115;
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function img(){return document.getElementById("homeMonthlyFieldImage")}
function hubCenter(svg){
  /* the visible K2 hub coin first, then the other hub pieces */
  var h=null,r=null;[document.getElementById("k2nd-hub"),document.getElementById("k2NeedleLogo"),svg.querySelector("#key2HomeCompassUpdateHub .k2-home-update-face"),svg.querySelector(".gaugeHubOuter")].some(function(e){
    if(!e||!e.getBoundingClientRect)return false;var q=e.getBoundingClientRect();if(q.width>0&&getComputedStyle(e).display!=="none"&&getComputedStyle(e).visibility!=="hidden"){h=e;r=q;return true}return false});
  if(!h||!svg.getScreenCTM)return null;
  var m=svg.getScreenCTM();if(!m)return null;
  var p=svg.createSVGPoint();p.x=r.left+r.width/2;p.y=r.top+r.height/2;p=p.matrixTransform(m.inverse());
  return{x:p.x,y:p.y};
}
function build(){
  var im=img();if(!im||!im.ownerSVGElement)return false;
  var svg=im.ownerSVGElement;
  var hc=hubCenter(svg);if(hc){cx=hc.x;cy=hc.y}
  if(layer&&layer.parentNode)layer.parentNode.removeChild(layer);
  layer=el("g",{id:"k2CompassNetwork","aria-hidden":"true","pointer-events":"none","visibility":"hidden"});
  /* the picture is moved/scaled by CSS; the wrapper takes the picture's own placement so its clip lands exactly where the picture shows, and the inner group undoes it so the backdrop is laid out in compass units */
  var inner=el("g",{class:"k2cn-inner"},layer);
  el("rect",{x:-20,y:-20,width:360,height:240,fill:"#c9dcf2"},inner);
  el("image",{href:BACKDROP,x:-20,y:-20,width:360,height:240,preserveAspectRatio:"xMidYMid slice"},inner);
  place();return true;
}
/* keep the layer just above the compass picture and its weather/night versions, below everything else */
function place(){
  var im=img();if(!im||!layer)return;var par=im.parentNode;
  var after=im;["k2fNightImg","k2WxSnowGround","k2WxRainGround"].forEach(function(id){var e=document.getElementById(id);
    if(e&&e.parentNode===par&&(after.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING))after=e});
  if(layer.parentNode!==par||layer.previousSibling!==after)par.insertBefore(layer,after.nextSibling);
  /* a photo the user chose in Settings (compass photo) shows instead of the backdrop */
  var custom=im.classList.contains("key2-custom-compass-photo");if(layer.style.display!==(custom?"none":""))layer.style.display=custom?"none":"";
  try{watch()}catch(_e){}syncGeometry();
  if(!document.getElementById("k2NeedleBlue")){var svg=im.ownerSVGElement,dfs=svg.querySelector("defs")||svg.insertBefore(document.createElementNS(NS,"defs"),svg.firstChild);
    dfs.insertAdjacentHTML("beforeend",'<filter id="k2NeedleBlue" color-interpolation-filters="sRGB"><feFlood flood-color="#2b5fd9"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feBlend in="b" in2="SourceGraphic" mode="multiply"/></filter>'
      /* only the hub art's neck (top 18% of the image, above the coin's rim) turns blue, so the needle runs into the hub */
      +'<filter id="k2HubNeckBlue" x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB"><feFlood flood-color="#2b5fd9" x="0" y="0" width="1" height="0.18" result="f"/><feComposite in="f" in2="SourceAlpha" operator="in" result="b"/><feBlend in="b" in2="SourceGraphic" mode="multiply"/></filter>')}
}
/* Match the source image geometry before each paint, not only on the slow maintenance tick. */
function syncGeometry(){
  var im=img();if(!im||!layer||!layer.isConnected)return;
  /* same clip and placement the picture actually uses, so none of the picture shows past the network */
  var clip=im.getAttribute("clip-path")||"url(#homeMoonClip)";
  if(layer.getAttribute("clip-path")!==clip)layer.setAttribute("clip-path",clip);
  try{var svg0=im.ownerSVGElement,a=svg0.getScreenCTM(),b=im.getScreenCTM();
    if(a&&b&&svg0.getBoundingClientRect().width>0){var M=a.inverse().multiply(b),I=M.inverse(),f=function(m){return"matrix("+[m.a,m.b,m.c,m.d,m.e,m.f].map(function(v){return(+v).toFixed(4)}).join(" ")+")"};
      if(![M.a,M.b,M.c,M.d,M.e,M.f,I.a,I.b,I.c,I.d,I.e,I.f].every(Number.isFinite))throw Error("invalid geometry");
      var t=f(M);if(layer.getAttribute("transform")!==t){layer.setAttribute("transform",t);layer.querySelector(".k2cn-inner").setAttribute("transform",f(I))}/* K2-0608P-13-mstr: shown only after two readings in a row agree, so it never appears before it is aligned */if(layer.getAttribute("visibility")!=="visible"){if(t===seenT)layer.setAttribute("visibility","visible");else{seenT=t;burst()}}return;}}catch(_e){}
  if(layer.getAttribute("visibility")!=="hidden")layer.setAttribute("visibility","hidden");seenT="";
 }
/* K2-0608P-13-mstr (owner, Dec 12 2026): no more recalculating on every screen refresh. The backdrop is re-aligned only when something that can move
   the compass picture actually changes - its size, its attributes or those of the groups around it, a new style sheet, a window resize or
   rotation, the app coming back on screen, or an animation/transition running in the compass. Each of those runs a short check that stops as
   soon as the position has held still for 3 frames (at most 2 seconds; longer only while an animation in the compass is still running). */
var seenT="",raf=0,still=0,frames=0,anims=0,watchedIm=null,ro=null,mo=null;
function step(){raf=0;if(document.hidden||!layer)return;var before=layer.getAttribute("transform");try{syncGeometry()}catch(_e){}
  still=layer.getAttribute("transform")===before&&layer.getAttribute("visibility")==="visible"?still+1:0;frames++;
  if((still<3&&frames<120)||(anims>0&&frames<600))raf=requestAnimationFrame(step)}
function burst(){frames=0;still=0;if(!raf)raf=requestAnimationFrame(step)}
function now(){/* re-align at once; keep checking for a few frames only if the position actually changed (or it is not shown yet) */if(!layer)return;var before=layer.getAttribute("transform");try{syncGeometry()}catch(_e){}if(layer.getAttribute("transform")!==before||layer.getAttribute("visibility")!=="visible")burst()}
function watch(){var im=img();if(!im||im===watchedIm||!im.ownerSVGElement)return;watchedIm=im;var svg=im.ownerSVGElement;
  try{ro&&ro.disconnect();if(window.ResizeObserver){ro=new ResizeObserver(function(){now()});ro.observe(svg);if(svg.parentElement)ro.observe(svg.parentElement)}}catch(_e){}
  try{mo&&mo.disconnect();mo=new MutationObserver(function(){now()});var opt={attributes:true,attributeFilter:["style","class","transform","x","y","width","height","clip-path","viewBox","href","preserveAspectRatio"]};
    for(var e=im;e&&e!==svg.parentNode;e=e.parentNode)mo.observe(e,opt);if(document.head)mo.observe(document.head,{childList:true})}catch(_e){}
  if(!svg.__k2cnAnim){svg.__k2cnAnim=true;/* only animations on the compass picture itself or a group holding it count - not the needle or other parts */var mine=function(e){var im2=img(),t=e.target;return !!(im2&&t&&(t===im2||(t.contains&&t.contains(im2))))};
    ["animationstart","transitionrun"].forEach(function(n){svg.addEventListener(n,function(e){if(mine(e)){anims++;burst()}},true)});
    ["animationend","animationcancel","transitionend","transitioncancel"].forEach(function(n){svg.addEventListener(n,function(e){if(mine(e)){anims=Math.max(0,anims-1);burst()}},true)})}}
["resize","orientationchange","pageshow"].forEach(function(n){window.addEventListener(n,burst,{passive:true})});
document.addEventListener("visibilitychange",function(){if(!document.hidden)burst()});
burst();
/* Projection and Plan values/labels, needle: readable on the light backdrop */
(function(){if(document.getElementById("k2CompassNetworkText"))return;var st=document.createElement("style");st.id="k2CompassNetworkText";
st.textContent='html body #homePage #k2v221Proj#k2v221Proj text.t1{fill:#1f7a45!important;stroke:none!important}'
+'html body #homePage #k2v221Proj#k2v221Proj text.k2pt-pv{fill:#1e3a5f!important;stroke:none!important}'
+'html body #homePage #k2v221Proj#k2v221Proj text.t2,html body #homePage #k2v221Proj#k2v221Proj text.k2pt-pl{fill:#334155!important;stroke:none!important;filter:none!important;text-shadow:none!important}'
/* the app's two-row Projection / Plan pair is replaced by the two single lines drawn below (k2CompassValues) */
+'html body #homePage #k2v221Proj#k2v221Proj text{display:none!important}'
+'#k2CompassValues text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
/* needle shaft in blue for contrast on the light network (hub coin unchanged) */
/* needle: blue outline with a white middle (the shaft picture carries its own colors), blue tip; the hub's neck is left white so the white middle runs into the hub */
+'html body #homePage #k2NeedleArt #k2nd-top{filter:none!important}'/* K2 Oct 29 2026: new tip art carries its own blue, white outline and glow */
+'html body #homePage #k2NeedleArt #k2nd-mid{filter:none!important}';
(document.head||document.documentElement).appendChild(st)})();
/* Plan and Projection as single lines, label first, centered on the hub:
   "Plan −1.40 Lbs." above the hub (where the pair sat), "Projection −2.95 Lbs." under the hub */
var PLAN_DY=-57,base=151;
function valuesG(){var g=document.getElementById("k2CompassValues");if(g)return g;
  g=el("g",{id:"k2CompassValues","aria-hidden":"true","pointer-events":"none"});
  /* Projection line is 15% larger than Plan, then 5% smaller (1.15 x 0.95) */
  [["plan","Plan","#1e3a5f",1,"#334155"],["proj","Projection","#1e3a5f",1.15*0.95,"#334155"]/* K2 Nov 3 2026: Projection uses the Plan line's colors (label #334155, number and Lbs. #1e3a5f) */].forEach(function(r){
    var t=el("text",{class:"k2cv-"+r[0],"text-anchor":"middle","dominant-baseline":"central"},g);
    el("tspan",{class:"k2cv-l","font-size":(7.6*r[3]).toFixed(2),"font-weight":"700",fill:r[4]},t).textContent=r[1]+" ";
    el("tspan",{class:"k2cv-v","font-size":(13.4*r[3]).toFixed(2),"font-weight":"800",fill:r[2]},t)});
  return g}
function k2ScaleOf(e){var m=e&&e.getScreenCTM&&e.getScreenCTM();return m?Math.hypot(m.a,m.b):0}
function svg0s(im){var m=im&&im.ownerSVGElement&&im.ownerSVGElement.getScreenCTM();return m?Math.abs(m.a):0}
function values(){var im=img(),src=document.getElementById("k2v221Proj");if(!im||!layer||!layer.parentNode)return;/* K2 Nov 3 2026: nothing to measure while Home is not showing; sizing while hidden set wrong sizes that were then corrected step by step on return (the creep) */var hpV=document.getElementById("homePage");if(!hpV||!hpV.classList.contains("active"))return;
  /* K2 Oct 28 2026: the values sit ABOVE the needle (the needle passes behind the Projection capsule); text has a thin dark outline */
  var g=valuesG(),sv=layer.parentNode,hubT=document.getElementById("key2HomeCompassUpdateHub");if(hubT&&hubT.parentNode===sv){if(g.parentNode!==sv||g.nextSibling!==hubT)sv.insertBefore(g,hubT)}else if(g.parentNode!==sv||sv.lastElementChild!==g)sv.appendChild(g);
  g.querySelectorAll("text").forEach(function(t){if(t.getAttribute("paint-order")!=="stroke"){t.setAttribute("stroke","#0b2a5a");t.setAttribute("stroke-width","0.7");t.setAttribute("stroke-opacity",".75");t.setAttribute("stroke-linejoin","round");t.setAttribute("paint-order","stroke")}});/* K2 Nov 3 2026: Projection in the same font as the Plan line (no outline; sizes unchanged) */(function(){var pt=g.querySelector(".k2cv-proj");if(!pt)return;if(pt.getAttribute("stroke")!=="none")pt.setAttribute("stroke","none");if(pt.getAttribute("font-family")!=="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif")pt.setAttribute("font-family","system-ui,-apple-system,'Segoe UI',Roboto,sans-serif");var pv2=pt.querySelector(".k2cv-v");if(pv2&&pv2.style.fontVariantNumeric!=="tabular-nums")pv2.style.fontVariantNumeric="tabular-nums"})();
  var t1=src&&src.querySelector(".t1"),t3=src&&src.querySelector(".k2pt-pv");
  var pv=String(t1&&t1.textContent||"").trim(),lv=String(t3&&t3.textContent||"").trim(),planOn=!!(t3&&t3.style.display!=="none"&&lv);
  var P=g.querySelector(".k2cv-plan"),R=g.querySelector(".k2cv-proj");var oldBar=g.querySelector(".k2cv-planbar");if(oldBar)oldBar.remove();
  if(P.querySelector(".k2cv-v").textContent!==lv)P.querySelector(".k2cv-v").textContent=lv;
  /* K2 Oct 29 2026: number and "Lbs." are separate so each can have its own size */{var sp=k2SplitLbs(pv),vv=R.querySelector(".k2cv-v"),uu=R.querySelector(".k2cv-u");if(!uu){uu=el("tspan",{class:"k2cv-u","font-weight":"800",fill:"#1e3a5f",dx:"3"},R)}if(vv.textContent!==sp[0])vv.textContent=sp[0];if(uu.textContent!==sp[1])uu.textContent=sp[1]}
  P.style.display="none";R.style.display=pv?"":"none";
  planPill(lv,planOn);
  /* bottom edge of the compass picture, and the bottom of the hub coin, in compass units */
  var M=null;try{var a=im.ownerSVGElement.getScreenCTM(),b=im.getScreenCTM();if(a&&b)M=a.inverse().multiply(b)}catch(_e){}
  if(M)base=M.b*160+M.d*151+M.f;
  var hubBot=cy+12,svg=im.ownerSVGElement,h=document.getElementById("k2nd-hub")||document.getElementById("k2NeedleLogo");
  try{if(h){var r=h.getBoundingClientRect();if(r.height>0){var m=svg.getScreenCTM().inverse(),p=svg.createSVGPoint();p.x=r.left+r.width/2;p.y=r.bottom;hubBot=p.matrixTransform(m).y}}}catch(_e){}
  /* Projection: midway between hub and compass edge, then raised 8 screen px */
  var up=0;try{var sc=svg.getScreenCTM();if(sc&&sc.d)up=8/Math.abs(sc.d)}catch(_e){}
  var projY=Math.max(hubBot+7,(hubBot+base)/2)-up;
  /* K2 Oct 29 2026: space between "Projection" and its value; the capsule widens with it */
  var rv=R.querySelector(".k2cv-v");if(rv&&rv.getAttribute("dx")!=="5")rv.setAttribute("dx","5");
  /* K2 Oct 29 2026: sizes match the Plan line exactly as drawn on screen: both numbers 18.7 px; "Plan"/"Projection" 10.8 px and "Lbs." 16.6 px (the size Projection showed). Each Projection piece is measured against its Plan twin and adjusted until they match. */
  try{var k=k2ScaleOf(R);if(k>0){var pp=document.getElementById("k2PlanPill"),pairs=[[".k2cv-l",".k2pp-l",10.8],[".k2cv-v",".k2pp-v",18.7],[".k2cv-u",".k2pp-u",16.6]];
    pairs.forEach(function(q){var t=R.querySelector(q[0]);if(!t)return;var f=parseFloat(t.getAttribute("font-size"))||q[2]/k,want=q[2]/k;
      var ref=pp&&pp.style.display!=="none"&&pp.style.visibility!=="hidden"?pp.querySelector(q[1]):null,rh=ref?ref.getBoundingClientRect().height:0,th=t.getBoundingClientRect().height;if(!(rh>0))rh=q[2]*1.2;/* a line of text is about 1.2x its font size tall; matches the Plan line when it is not showing */
      if(rh>0&&th>0){var nf=f*rh/th;if(Math.abs(nf-f)/f>0.02)want=nf;else want=f}
      var s=want.toFixed(2);if(t.getAttribute("font-size")!==s)t.setAttribute("font-size",s)})}}catch(_e){}
  P.setAttribute("x",cx.toFixed(2));P.setAttribute("y",(cy+PLAN_DY).toFixed(2));
  /* K2 Oct 29 2026: Projection and its value sit under the hub, centered between the hub and the bottom of the compass picture */
  var pxu=0;try{var vb=rv&&rv.getBoundingClientRect(),vf=rv&&parseFloat(rv.getAttribute("font-size"));if(vb&&vb.height>0&&vf>0)pxu=vb.height/(vf*1.2)}catch(_e){}R.setAttribute("y",((hubBot+base)/2-(pxu>0?3/pxu:0)).toFixed(2));/* K2 Oct 29 2026: raised 3 px */
  /* capsule outlines: Plan in the dial capsule's navy; Projection in the same thin navy as the Plan capsule (K2 Oct 29 2026, was white) */
  [[P,"k2cv-planbox","#1e3a5f",false],[R,"k2cv-projbox","#1e3a5f",false/* K2 Oct 29 2026: no Projection capsule outline */]].forEach(function(c){
    var box=g.querySelector("."+c[1]);if(!box){box=el("rect",{class:c[1],fill:"none",stroke:c[2],"stroke-width":"1.2"});g.insertBefore(box,g.firstChild)}
    /* K2 Oct 29 2026: Projection capsule inside is transparent (white outline only) */if(c[1]==="k2cv-projbox"&&box.getAttribute("fill")!=="none"){box.setAttribute("fill","none");box.removeAttribute("fill-opacity")}
    box.style.display=c[3]?"":"none";if(!c[3])return;
    try{var bb=c[0].getBBox();if(bb.width>0){var px=5,py=1.6,h=bb.height+py*2;box.setAttribute("x",(bb.x-px).toFixed(2));box.setAttribute("y",(bb.y-py).toFixed(2));box.setAttribute("width",(bb.width+px*2).toFixed(2));box.setAttribute("height",h.toFixed(2));box.setAttribute("rx",(h/2).toFixed(2))}}catch(_e){}});
  R.setAttribute("x",cx.toFixed(2));
  /* K2-0608P-13-mstr (owner, Dec 13 2026; OWNER ACCOUNT ONLY, testing): This Week shows two values side by side under the hub -
     Entries (left: the calorie and exercise projection that moves the needle, formerly labelled Projection) and
     Projection (right: K2loss's demonstrated rate x 7 from the Worker; a dash until it is demonstrated). Projection is display only. */
  try{var hpE=document.getElementById("homePage"),own=document.documentElement.classList.contains("k2-admin"),wk=hpE&&hpE.dataset.k2fPeriod==="week"&&R.style.display!=="none";
    var D=g.querySelector(".k2cv-demo"),rl=R.querySelector(".k2cv-l");
    if(!(own&&wk)){if(D)D.style.display="none";if(rl&&rl.textContent!=="Projection ")rl.textContent="Projection ";if(R.hasAttribute("transform"))R.removeAttribute("transform");}
    else{if(rl&&rl.textContent!=="Entries ")rl.textContent="Entries ";
      if(!D){D=el("text",{class:"k2cv-demo","text-anchor":"middle","dominant-baseline":"central",stroke:"none","paint-order":"stroke","font-family":"system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"},g);
        el("tspan",{class:"k2cv-l","font-weight":"700",fill:"#334155"},D).textContent="Projection ";
        var dv=el("tspan",{class:"k2cv-v","font-weight":"800",fill:"#1e3a5f",dx:"5"},D);dv.style.fontVariantNumeric="tabular-nums";
        el("tspan",{class:"k2cv-u","font-weight":"800",fill:"#1e3a5f",dx:"3"},D).textContent="Lbs."}
      D.style.display="";
      [".k2cv-l",".k2cv-v",".k2cv-u"].forEach(function(c){var a=R.querySelector(c),b=D.querySelector(c);if(a&&b){var f=a.getAttribute("font-size");if(f&&b.getAttribute("font-size")!==f)b.setAttribute("font-size",f)}});
      var w=window.__key2DemonstratedWeek,n=Number(w),txt=(w===null||w===undefined||!Number.isFinite(n))?"\u2014":((Math.round(Math.abs(n)*100)===0?"":n>0?"\u2212":"+")+(Math.round(Math.abs(n)*100)/100).toFixed(2));
      var dvv=D.querySelector(".k2cv-v"),duu=D.querySelector(".k2cv-u");if(dvv.textContent!==txt)dvv.textContent=txt;var uShow=txt==="\u2014"?"none":"";if(duu.style.display!==uShow)duu.style.display=uShow;
      D.setAttribute("y",R.getAttribute("y"));
      if(D.getAttribute("stroke")!=="none")D.setAttribute("stroke","none");
      /* the pair fits between the compass's left edge and the settings gear (same margin on both sides), centered in that space; it is scaled down only as much as needed to fit */
      var wR=R.getBBox().width,wD=D.getBBox().width,gap=wR>0?wR*0.12:8,tot=wR+gap+wD,lo=cx-tot/2,hi=cx+tot/2,k=1;
      try{var ctm=sv.getScreenCTM(),gr=document.getElementById("k2CompassGear"),sr=sv.getBoundingClientRect(),q=gr&&gr.getBoundingClientRect();
        if(ctm&&ctm.a&&q&&q.width>0&&sr.width>0){var toX=function(X){return(X-ctm.e)/ctm.a};var rgt=toX(q.left-4),lft=toX(sr.left+Math.max(0,sr.right-q.right));if(rgt>lft){lo=lft;hi=rgt;k=Math.min(1,(hi-lo)/tot)}}}catch(_e){}
      var mid=(lo+hi)/2,y0=parseFloat(R.getAttribute("y"))||0,xR=mid-tot*k/2+wR*k/2,xD=mid+tot*k/2-wD*k/2;
      if(tot<=hi-lo&&cx-tot/2>=lo&&cx+tot/2<=hi){xR=cx-tot/2+wR/2;xD=cx+tot/2-wD/2;k=1}
      R.setAttribute("x",xR.toFixed(2));D.setAttribute("x",xD.toFixed(2));
      [[R,xR],[D,xD]].forEach(function(z){var tf=k<1?"matrix("+k.toFixed(4)+" 0 0 "+k.toFixed(4)+" "+((1-k)*z[1]).toFixed(2)+" "+((1-k)*y0).toFixed(2)+")":"";if((z[0].getAttribute("transform")||"")!==tf){if(tf)z[0].setAttribute("transform",tf);else z[0].removeAttribute("transform")}})}}catch(_e){}
}
/* Plan capsule centered under the This Week / 1 Month / 6 Months tabs */
function k2SplitLbs(s){s=String(s||"").trim();var m=s.match(/^(.*?)\s*(Lbs\.?)$/i);return m?[m[1],m[2]]:[s,""]}
function planPill(v,on){var tabs=document.querySelector("#homePage .k2v173-pill");if(!tabs||!tabs.parentNode)return;
  var p=document.getElementById("k2PlanPill");
  if(!p){p=document.createElement("div");p.id="k2PlanPill";p.setAttribute("aria-label","Plan");p.innerHTML='<span class="k2pp-l">Plan</span><span class="k2pp-v"></span><span class="k2pp-u"></span>'}
  if(p.previousElementSibling!==tabs)tabs.insertAdjacentElement("afterend",p);
  var sp=k2SplitLbs(v),t=p.querySelector(".k2pp-v"),u=p.querySelector(".k2pp-u");if(!u){u=document.createElement("span");u.className="k2pp-u";p.appendChild(u)}if(t.textContent!==sp[0])t.textContent=sp[0];if(u.textContent!==sp[1])u.textContent=sp[1];/* K2-1013A-12-mstr (owner): the Plan line keeps its space when it has no value, so the Compass below it never moves */if(p.style.display)p.style.display="";p.style.visibility=on?"":"hidden"}
(function(){if(document.getElementById("k2PlanPillCss"))return;var st=document.createElement("style");st.id="k2PlanPillCss";
st.textContent='#homePage #k2PlanPill{display:flex;align-items:baseline;justify-content:center;gap:6px;width:max-content;margin:8px auto 0;padding:3px 14px;border:0;border-radius:999px;background:transparent;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.2;position:relative;z-index:2}'
+'#homePage #k2PlanPill .k2pp-l{font-size:10.8px;font-weight:700;color:#334155}'
+'#homePage #k2PlanPill .k2pp-v{font-size:18.7px;font-weight:800;color:#1e3a5f;font-variant-numeric:tabular-nums}'
+'#homePage #k2PlanPill .k2pp-u{font-size:16.6px;font-weight:800;color:#1e3a5f;margin-left:-3px}'
/* This Week (selected tab) in a lighter blue */
+'html body #homePage .k2v173-pill .k2pt-tabs button.on{background:#5d8ef0!important;background-image:none!important}';
(document.head||document.documentElement).appendChild(st)})();
var vObs=null;
function watchValues(){var src=document.getElementById("k2v221Proj");if(!src||src===watchValues.src)return;watchValues.src=src;
  try{vObs&&vObs.disconnect();vObs=new MutationObserver(function(){try{values()}catch(_e){}});vObs.observe(src,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["style"]})}catch(_e){}}
function needleArt(){var m=document.getElementById("k2nd-mid");if(!m)return;var want=BACKDROP.replace(/key2-compass-backdrop\.webp(?:\?.*)?$/,"k2nd2-mid-whitefill.png");if(m.getAttribute("href")!==want)m.setAttribute("href",want)}
function tick(){try{needleArt()}catch(_e){}
  var im=img();if(!im)return;
  if(!layer||!layer.isConnected)build();
  else{var hc=hubCenter(im.ownerSVGElement);if(hc){cx=hc.x;cy=hc.y}place()}
  try{watchValues();values()}catch(_e){}
}
setInterval(tick,1500);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",tick);else tick();
})();
