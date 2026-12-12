/* Key2: "K2 Team" button in the bottom bar (next to Home).
   Chat (Star), H2O (Blu) and Ask (K2) leave the row under the Home compass and live in this menu.
   Each choice does exactly what tapping that mascot on Home did. H2O still pops up on Home like before
   (while water is due, and for a moment after a cup is logged). */
(function(){
"use strict";
if(window.__k2Team)return;window.__k2Team=true;
var $=function(id){return document.getElementById(id)};
var AMAR_SRC=(function(){var s=document.currentScript&&document.currentScript.src||"";return s.replace(/key2-team\.js.*$/,"")+"key2-amar-moon.png"})();
var ICON='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="6.4" r="3.5"/><path d="M5.6 20.5c0-4.3 2.8-7.2 6.4-7.2s6.4 2.9 6.4 7.2z"/><circle cx="4.6" cy="8.6" r="2.6"/><path d="M0 18.6c0-3.2 1.9-5.4 4.6-5.4.9 0 1.7.2 2.4.7-1.3 1.3-2.2 3-2.5 4.7z"/><circle cx="19.4" cy="8.6" r="2.6"/><path d="M24 18.6c0-3.2-1.9-5.4-4.6-5.4-.9 0-1.7.2-2.4.7 1.3 1.3 2.2 3 2.5 4.7z"/></svg>');

var css=''
/* the mascot row no longer takes room under the compass; the Today capsule (in the same block) moves up to just under the compass */
+'html body #homePage #k2HomeTrio#k2HomeTrio{margin-top:var(--k2team-mt,0px)!important;margin-bottom:0!important;overflow:visible!important;position:relative!important}'
+'html body #homePage #k2HomeTrio#k2HomeTrio #k2TrioPal,html body #homePage #k2HomeTrio#k2HomeTrio #k2TrioAsk{display:none!important}'

+'html body #homePage #k2HomeTrio#k2HomeTrio #k2TrioAquaTile{position:absolute!important;left:50%!important;bottom:var(--k2team-h2o-lift,6px)!important;top:auto!important;transform:translateX(-50%)!important;z-index:6!important}'
/* H2O no longer pops up on Home: a due reminder shows only as the red dot on K2 Team, and inside the menu on H2O */
+'html body #homePage #k2HomeTrio#k2HomeTrio #k2TrioAquaTile{display:none!important}'
+'html body #homePage #k2HomeTrio#k2HomeTrio #k2TrioAquaTile .k2t-name{display:none!important}'
/* the bottom bar button */
+'html.k2-fresh body #bottomNav #k2NavTeam .icon::before{-webkit-mask-image:url("'+ICON+'");mask-image:url("'+ICON+'")}'
+'#bottomNav #k2NavTeam{position:relative}'
+'#bottomNav #k2NavTeam .k2team-dot{position:absolute;top:2px;left:calc(50% - 17px);width:9px;height:9px;border-radius:50%;background:#e32636;box-shadow:0 0 0 2px #fff}'
+'#bottomNav #k2NavTeam .k2team-dot.hidden{display:none}'
+'html.k2-fresh body #bottomNav #k2NavTeam[aria-expanded="true"]{color:var(--k2f-calm-blue,#0a6cff)!important}'
+'html.k2-fresh body #bottomNav #k2NavTeam[aria-expanded="true"] .icon::before{background:var(--k2f-calm-blue,#0a6cff)!important}'
/* the menu */
+'#k2TeamMenu{position:fixed;z-index:2147480000;left:50%;transform:translateX(-50%);width:min(92vw,360px);box-sizing:border-box;padding:12px 10px 10px;border-radius:20px;background:#fff;border:1px solid #dce6f6;box-shadow:0 10px 30px rgba(25,55,110,.18);display:grid;grid-template-columns:repeat(3,1fr);gap:6px}'
+'#k2TeamMenu.hidden{display:none}'
+'#k2TeamMenu .k2tm-item{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px 6px;margin:0;border:0;border-radius:14px;background:transparent;color:#7a879c;font:700 13px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:none;min-height:0;width:auto}'
+'#k2TeamMenu .k2tm-item:active{background:#eef4fc}'
+'#k2TeamMenu .k2tm-vis{position:relative;width:52px;height:52px;display:flex;align-items:center;justify-content:center}'
+'#k2TeamMenu .k2tm-vis img{width:52px;height:52px;object-fit:contain;display:block}'
+'#k2TeamMenu .k2tm-dot{position:absolute;top:0;left:2px;width:10px;height:10px;border-radius:50%;background:#e32636;box-shadow:0 0 0 2px #fff;display:none}'
+'#k2TeamMenu .k2tm-item.k2tm-alert .k2tm-dot{display:block}'
+'#k2TeamMenu .k2tm-h2o .k2tm-mid{font-size:.72em;position:relative;top:.22em}'
/* K2-1243P-05-mstr (owner, Nov 26 2026): Key2 Pal is back. The CSS that parked the chat (thread, typing bar, chat manager hidden; header replaced by "Amar") is removed. */
/* K2-1243P-05-mstr (owner, Nov 26 2026): on the Key2 Pal screen the AMAR Twilight banner is replaced by three buttons - Amar, Aqua Girl, K2 -
   evenly spread, same pictures as before, each with its own red dot. Amar opens AMAR Twilight directly (K2-1243P-05-mstr). */
+'#k2PalTeamRow{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 12px;background:#fff;border-bottom:1px solid #e3eaf6}'
/* K2-1243P-05-mstr (owner): Amar, Aqua and K2 are round buttons; the picture fills the inner circle, the name sits under it */
+'#k2PalTeamRow .k2pt-item{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;margin:0;border:0;background:none;color:#334155;font:700 13px/1.15 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:none;min-height:0;width:auto}'
+'#k2PalTeamRow .k2pt-vis{position:relative;width:min(100%,96px);aspect-ratio:1/1;height:auto;border-radius:50%;border:1px solid #dce6f6;background:#f7faff;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:6px}'
+'#k2PalTeamRow .k2pt-item:active .k2pt-vis,#k2PalTeamRow .k2pt-item.k2pt-on .k2pt-vis{background:#e8f0fe;border-color:#9db8f2}'
+'#k2PalTeamRow .k2pt-vis img{width:100%;height:100%;object-fit:contain;display:block}'
+'#k2PalTeamRow .k2pt-dot{position:absolute;top:6%;left:6%;width:12px;height:12px;border-radius:50%;background:#e32636;box-shadow:0 0 0 2px #fff;display:none}'
+'#k2PalTeamRow .k2pt-item.k2pt-alert .k2pt-dot{display:block}'
+'#askCoachModal:not(.k2-amar-open) #k2PalPinned{display:none!important}'
+'#k2PalAmarEmpty{margin:8px 12px;padding:12px;border-radius:14px;background:#f1f5fb;color:#64748b;font:600 14px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}'
+'#askCoachModal:not(.k2-amar-open) #k2PalAmarEmpty{display:none!important}'
+'';
var st=document.createElement("style");st.id="k2TeamCss";st.textContent=css;(document.head||document.documentElement).appendChild(st);

/* the three choices: picture taken from the mascot as it appears on Home; choosing taps that mascot */
var ITEMS=[
 /* K2-0408P-01-mstr: Chat (Star) is replaced by Amar. It opens the same panel, which now shows only AMAR Twilight and notifications;
    the chat (messages, typing, photo, mic, Star Feedback) is parked: hidden, not deleted. Its dot no longer counts unread chat messages. */
 {key:"pal",label:"Amar",src:function(){return AMAR_SRC},
  alert:function(){var v=function(id){var e=$(id);if(!e||e.classList.contains("hidden"))return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0};/* K2-0435A-12-mstr (owner, Dec 11 2026): a new AMAR Twilight lights Amar (and K2 Team) until it is opened - read from the Twilight unread flag itself, not from the Home dot being on screen (it never is) */var tw=$("amarReflectionNavDot");return v("challengeNavDot")||!!(tw&&!tw.classList.contains("hidden"))},
  go:function(){var e=$("k2TrioPal");if(e)e.click()}},
 {key:"h2o",label:"Aqua Gal",src:function(){/* K2-1243P-05-mstr: the resting Aqua Girl (closed mouth, eyes open), not the after-water wink */var d=$("k2WaterDrop"),i=d&&(d.querySelector("img:not(.k2-grin)")||d.querySelector("img"));return i&&i.getAttribute("src")||""},
  alert:function(){var e=$("k2TrioAquaTile");return!!(e&&e.classList.contains("k2t-alert"))},
  go:function(){var d=$("k2WaterDrop");if(d)d.click()}},
 {key:"ask",label:"K2",src:function(){var i=document.querySelector("#k2TrioAsk img");return i&&i.getAttribute("src")||""},
  alert:function(){/* K2-0435A-12-mstr (owner, Dec 11 2026): a finished meal analysis no longer lights K2 in K2 Team - the Meals red dot shows it */return false},
  go:function(){var e=$("k2TrioAsk");if(e)e.click();askNearTeam()}}
];

/* Ask opens its Guide / Meal choice; with Ask off Home it would land at the top of the screen, so it sits just above the K2 Team button */
function askNearTeam(){var c=$("k2AskChoice"),n=$("k2NavTeam"),bar=$("bottomNav");if(!c||c.classList.contains("hidden")||!n)return;
  var r=n.getBoundingClientRect(),top=(bar?bar.getBoundingClientRect().top:r.top)-c.offsetHeight-10,w=c.offsetWidth;
  c.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";c.style.top=Math.max(8,top)+"px"}
function menu(){var m=$("k2TeamMenu");if(m)return m;
 m=document.createElement("div");m.id="k2TeamMenu";m.className="hidden";m.setAttribute("role","menu");m.setAttribute("aria-label","K2 Team");
 ITEMS.forEach(function(it){var b=document.createElement("button");b.type="button";b.className="k2tm-item k2tm-"+it.key;b.setAttribute("role","menuitem");
  b.innerHTML='<span class="k2tm-vis"><img alt=""><span class="k2tm-dot"></span></span><span class="k2tm-label"></span>';
  var l=b.querySelector(".k2tm-label");l.textContent=it.label;
  b.setAttribute("aria-label",it.label);
  b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();close();setTimeout(function(){try{it.go()}catch(_e){}},0)});
  m.appendChild(b)});
 document.body.appendChild(m);return m}
function fill(){var m=menu();ITEMS.forEach(function(it){var b=m.querySelector(".k2tm-"+it.key);if(!b)return;var img=b.querySelector("img"),s=it.src();if(s&&img.getAttribute("src")!==s)img.setAttribute("src",s);b.classList.toggle("k2tm-alert",it.alert())})}
function place(){var m=$("k2TeamMenu"),n=$("bottomNav");if(!m||!n)return;var r=n.getBoundingClientRect();m.style.bottom=Math.max(8,window.innerHeight-r.top+10)+"px"}
function isOpen(){var m=$("k2TeamMenu");return!!(m&&!m.classList.contains("hidden"))}
function open(){fill();var m=menu();m.classList.remove("hidden");place();var b=$("k2NavTeam");if(b)b.setAttribute("aria-expanded","true")}
function close(){var m=$("k2TeamMenu");if(m)m.classList.add("hidden");var b=$("k2NavTeam");if(b)b.setAttribute("aria-expanded","false")}

function button(){var nav=$("bottomNav");if(!nav)return null;var b=$("k2NavTeam");
 if(!b){b=document.createElement("button");b.type="button";b.id="k2NavTeam";b.setAttribute("aria-label","K2 Team");b.setAttribute("aria-haspopup","menu");b.setAttribute("aria-expanded","false");
  b.innerHTML='<span class="icon" aria-hidden="true"></span><span class="k2team-dot hidden" aria-hidden="true"></span>K2 Team';
  /* K2-1243P-05-mstr (owner, Nov 26 2026): K2 Team opens the Key2 Pal home screen (the menu no longer pops up; where Aqua Girl, K2 and Amar go is still to be decided) */
  b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();close();var was=Array.prototype.slice.call(nav.querySelectorAll("button.active")).filter(function(x){return x!==b});try{openKey2PalPage(b)}catch(_e){try{openAskCoach()}catch(_x){}}palReturn(b,was)})}
 var home=nav.querySelector('button[data-page="homePage"]');
 if(home&&home.nextElementSibling!==b)home.insertAdjacentElement("afterend",b);
 return b}
/* K2-1243P-05-mstr: when Key2 Pal closes, the bottom bar highlights the page you are on again (not K2 Team) */
function palReturn(b,was){var m=$("askCoachModal");if(!m||typeof MutationObserver!=="function")return;var ob=new MutationObserver(function(){if(!m.classList.contains("hidden"))return;ob.disconnect();if(!b.classList.contains("active"))return;b.classList.remove("active");was.forEach(function(x){x.classList.add("active")})});ob.observe(m,{attributes:true,attributeFilter:["class"]})}
/* Today capsule sits GAP px under the bottom edge of the compass (18 = 10 px lower than before) */
var GAP=18;
function lift(){var hp=$("homePage");if(!hp||!hp.classList.contains("active"))return;var t=$("k2HomeTrio"),cap=$("k2v212Cal"),arc=$("k2SilverCompassArcFull");if(!t||!cap)return;
 var c=cap.getBoundingClientRect(),tr=t.getBoundingClientRect();if(!(c.height>0))return;
 /* H2O pop-up: picture straddles the compass edge, its bottom 18 px into the Today capsule, as it sat before */
 var v=document.querySelector("#k2TrioAquaTile .k2t-vis"),vr=v&&v.getBoundingClientRect();
 if(vr&&vr.height>0){var cur0=parseFloat(t.style.getPropertyValue("--k2team-h2o-lift"))||0,dd=vr.bottom-(c.top+18);if(Math.abs(dd)>=1)t.style.setProperty("--k2team-h2o-lift",(cur0+dd).toFixed(1)+"px")}
 if(!arc)return;var e=arc.getBoundingClientRect();if(!(e.height>0))return;
 var d=(e.bottom+GAP)-c.top;if(Math.abs(d)<1)return;var cur=parseFloat(t.style.getPropertyValue("--k2team-mt"))||0;t.style.setProperty("--k2team-mt",(cur+d).toFixed(1)+"px")}
function amarHead(){var h=document.querySelector("#askCoachModal .ask-coach-header");if(!h||$("k2AmarHead"))return;var d=document.createElement("div");d.id="k2AmarHead";d.innerHTML='<h2>Amar</h2><button type="button" aria-label="Back">\u2039</button>';
 d.querySelector("button").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();try{closeAskCoach()}catch(_e){var m=$("askCoachModal");if(m)m.classList.add("hidden")}});h.appendChild(d)}
function amarEmpty(){try{amarHead()}catch(_e){}var m=$("askCoachModal"),p=$("k2PalPinned");if(!m||!p)return;var e=$("k2AmarEmpty");if(!e){e=document.createElement("div");e.id="k2AmarEmpty";e.className="hidden";e.textContent="No notifications right now.";p.insertAdjacentElement("afterend",e)}
 var shown=!p.classList.contains("hidden")&&p.getBoundingClientRect().height>0;e.classList.toggle("hidden",shown)}

/* K2-1243P-05-mstr: the Amar / Aqua Gal / K2 buttons on the Key2 Pal screen */
/* K2-1243P-05-mstr (owner): Aqua opened from the Pal row returns to the Pal chat when its pop-up is closed (X or tap outside); its Settings button still goes to Settings */
/* K2 change (owner, Dec 1 2026): when Aqua Gal had a reminder and water is entered, closing her just closes - no going back to the K2 Team list (it was only a reminder) */
function aquaBackToPal(hadAlert){if(typeof MutationObserver!=="function")return;var tries=0;(function wait(){var o=$("k2AquaBig");if(!o||!o.classList.contains("is-open")){if(++tries<20)setTimeout(wait,50);return}
 var cnt=function(){var c=$("k2AquaBigCount");return Number(c&&c.textContent)||0},cups0=cnt();
 var toSettings=false,st=$("k2AquaBigSettings");function onSt(){toSettings=true}if(st)st.addEventListener("click",onSt,true);
 var ob=new MutationObserver(function(){if(o.classList.contains("is-open"))return;ob.disconnect();if(st)st.removeEventListener("click",onSt,true);if(toSettings)return;if(hadAlert&&cnt()>cups0)return;
  setTimeout(function(){var ch=$("k2AquaChoice");if(ch&&!ch.classList.contains("hidden"))return;var b=$("k2NavTeam");if(b)b.click()},200)});
 ob.observe(o,{attributes:true,attributeFilter:["class"]})})()}
function palRow(){var m=$("askCoachModal"),pin=$("k2PalPinned");if(!m||!pin)return;var row=$("k2PalTeamRow");
 if(!row){row=document.createElement("div");row.id="k2PalTeamRow";row.setAttribute("role","group");row.setAttribute("aria-label","K2 Team");
  ITEMS.forEach(function(it){var b=document.createElement("button");b.type="button";b.className="k2pt-item k2pt-"+it.key;b.setAttribute("aria-label",it.label);
   b.innerHTML='<span class="k2pt-vis"><img alt=""><span class="k2pt-dot"></span></span><span class="k2pt-label"></span>';b.querySelector(".k2pt-label").textContent=(it.key==="h2o"&&window.key2AquaName)?window.key2AquaName():it.label;
   b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();
    /* K2-1243P-05-mstr (owner): Amar goes straight to the AMAR Twilight page; K2 opens the Key2 Guide (information page) */
    if(it.key==="pal"){try{window.key2PalOpenTwilight(e)}catch(_e){}return}
    try{closeAskCoach()}catch(_e){m.classList.add("hidden")}
    if(it.key==="ask"){setTimeout(function(){try{window.key2OpenAskPalChooser(null)}catch(_e){try{it.go()}catch(_x){}}},0);return}
    if(it.key==="h2o")aquaBackToPal(it.alert());
    setTimeout(function(){try{it.go()}catch(_e){}},0)});
   row.appendChild(b)});
  pin.insertAdjacentElement("beforebegin",row)}
 else if(row.nextElementSibling!==pin)pin.insertAdjacentElement("beforebegin",row);
 ITEMS.forEach(function(it){var b=row.querySelector(".k2pt-"+it.key);if(!b)return;var img=b.querySelector("img"),src="";try{src=it.src()}catch(_e){}if(src&&img.getAttribute("src")!==src)img.setAttribute("src",src);var al=false;try{al=it.alert()}catch(_e){}b.classList.toggle("k2pt-alert",!!al)});
 if(m.classList.contains("hidden")&&m.classList.contains("k2-amar-open")){m.classList.remove("k2-amar-open");var ab=row.querySelector(".k2pt-pal");if(ab)ab.classList.remove("k2pt-on")}
 palEmpty()}
function palEmpty(){var m=$("askCoachModal"),pin=$("k2PalPinned");if(!m||!pin)return;var e=$("k2PalAmarEmpty");if(!e){e=document.createElement("div");e.id="k2PalAmarEmpty";e.textContent="No notifications right now.";pin.insertAdjacentElement("afterend",e)}
 var has=!pin.classList.contains("hidden")&&pin.children.length>0&&String(pin.textContent||"").trim().length>0;e.hidden=has}
function sync(){try{lift()}catch(_e){}try{palRow()}catch(_e){}var b=button();if(!b)return;var any=ITEMS.some(function(it){try{return it.alert()}catch(_e){return false}});/* K2 bug fix (owner, Nov 30 2026): Star's unread messages light the K2 Team button too */if(!any){var pd=$("palUnreadDot");if(pd&&!pd.classList.contains("hidden"))any=true}
 var d=b.querySelector(".k2team-dot");if(d)d.classList.toggle("hidden",!any);if(isOpen()){fill();place()}}

document.addEventListener("click",function(e){if(!isOpen())return;if(e.target.closest&&(e.target.closest("#k2TeamMenu")||e.target.closest("#k2NavTeam")))return;close()},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&isOpen())close()});
window.addEventListener("resize",function(){if(isOpen())place()});
setInterval(sync,700);[200,900,2000].forEach(function(t){setTimeout(sync,t)});
})();
