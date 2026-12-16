/* Key2 Fresh UI layer — visual only.
   Reads values the app already produces; never writes app state, never changes calculations. */
(function(){"use strict";
if(window.__k2FreshUi)return;window.__k2FreshUi=true;
const NS="http://www.w3.org/2000/svg";
const BASE=String((document.currentScript&&document.currentScript.src)||"").replace(/[?#].*$/,"").replace(/[^/]*$/,"");
const VER=(String((document.currentScript&&document.currentScript.src)||"").match(/[?&]v=([^&]+)/)||[])[1]||"";
const $=id=>document.getElementById(id);
const q=(s,r)=>(r||document).querySelector(s);
const qa=(s,r)=>Array.from((r||document).querySelectorAll(s));
function safe(fn){try{return fn()}catch(_e){return null}}
document.documentElement.classList.add("k2-fresh");

/* ---------- Icons (24x24 line icons) ---------- */
const I={
home:'<path d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>',
meals:'<path d="M6 3v6.5a2.5 2.5 0 0 0 5 0V3"/><path d="M8.5 3v18"/><path d="M18 21V3c-2.2 1.4-3.3 4.2-3.3 7.3 0 2 1.1 3.2 3.3 3.2"/>',
exercise:'<circle cx="5.8" cy="16.8" r="3.6"/><circle cx="18.2" cy="16.8" r="3.6"/><path d="M5.8 16.8 9.6 10h6l2.6 6.8"/><path d="M9.6 10 12.4 16.8h-6.6"/><path d="M8.6 7.5h3"/><path d="M15.6 10l-1.3-3.5h2.4"/>',
progress:'<path d="M5 20v-7"/><path d="M12 20V5"/><path d="M19 20v-10"/>',
interaction:'<path d="M20.5 11.6a8.1 8.1 0 0 1-11.8 7.2L3.5 20.4l1.6-4.7a8.1 8.1 0 1 1 15.4-4.1z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
more:'<path d="M11 3.5l1.9 5 5.1 1.9-5.1 1.9L11 17.3l-1.9-5L4 10.4l5.1-1.9z"/><path d="M18.5 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8l1.7 2.4 2.9-.7.7 2.9 2.4 1.7-1.3 2.9 1.3 2.9-2.4 1.7-.7 2.9-2.9-.7L12 21.2l-1.7-2.4-2.9.7-.7-2.9-2.4-1.7 1.3-2.9-1.3-2.9 2.4-1.7.7-2.9 2.9.7z"/>',
leaf:'<path d="M5 19c0-8 5-13.5 15-14-.4 10-6 15-14 15"/><path d="M5 19c3-4 6-6.5 9.5-8.5"/>',
store:'<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5.5 12v8h13v-8"/><path d="M10 20v-4.5h4V20"/>',
cart:'<circle cx="9" cy="19.5" r="1.4"/><circle cx="17.5" cy="19.5" r="1.4"/><path d="M3 4h2.5l2.3 11h10.4l2-7.5H6.6"/>',
book:'<path d="M4 5.5A2 2 0 0 1 6 3.5h5.5v16H6a2 2 0 0 0-2 2z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5.5v16H18a2 2 0 0 1 2 2z"/>',
scale:'<path d="M12 3.5v17"/><path d="M7.5 20.5h9"/><path d="M5 7h14"/><path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0z"/><path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
users:'<circle cx="9" cy="8" r="3.3"/><path d="M2.8 20c.4-3.6 3-5.6 6.2-5.6s5.8 2 6.2 5.6"/><path d="M15.5 4.9a3.2 3.2 0 0 1 0 6.2"/><path d="M17.5 14.6c2.1.6 3.4 2.4 3.7 5.4"/>',
phone:'<rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4"/><path d="M11 17.8h2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-4.2 3.6-6.5 7.5-6.5s6.9 2.3 7.5 6.5"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
run:'<circle cx="14.5" cy="4.5" r="1.8"/><path d="M6 20.5l3.3-5 3 2 1.2-5.5"/><path d="M7.5 10.5l3.5-2.4 3.5 1.2 2 3.2 3 .8"/><path d="M13.5 12l3 3.2-1.2 5.3"/>',
drop:'<path d="M12 3.2s6.5 7 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3.2 12 3.2z"/>',
bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
compass:'<circle cx="12" cy="12" r="8.6"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
moon:'<path d="M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z"/>',
flame:'<path d="M12 21.2c-3.7 0-6.4-2.6-6.4-6.2 0-3.4 2.3-5.4 3.6-7.7.6 1.4 1.4 2.4 2.5 2.9C11.4 7 12.4 4.6 14.4 2.8c.4 3.3 4 5.9 4 11.6 0 4-2.7 6.8-6.4 6.8z"/><path d="M12 21.2c-1.6 0-2.8-1.2-2.8-2.8 0-2 1.6-3 2.8-4.8 1.2 1.8 2.8 2.8 2.8 4.8 0 1.6-1.2 2.8-2.8 2.8z"/>',
calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.2"/><path d="M3.5 9.8h17"/><path d="M8 3v4M16 3v4"/>',
chart:'<path d="M4 4v16h16"/><path d="M7.5 14.5l3.5-4 3 2.5 4.5-6"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1"/>',
music:'<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="17.5" cy="16" r="2.6"/>',
info:'<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.5"/><path d="M12 7.8h.01"/>',
dots:'<circle cx="6" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.7" fill="currentColor" stroke="none"/>'
};
const svgIcon=(name,cls)=>'<svg class="'+(cls||"k2f-ic")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(I[name]||I.info)+"</svg>";
/* Nav icons are built in (not separate downloads): on mobile data a single failed icon download used to leave that bottom-bar icon blank until the app was reopened. */
const NAV_PNG={"home": "data:image/png;base64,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", "meals": "data:image/png;base64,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", "exercise": "data:image/png;base64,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", "progress": "data:image/png;base64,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", "interaction": "data:image/png;base64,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", "more": "data:image/png;base64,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", "settings": "data:image/png;base64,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"};
const navPngUrl=n=>NAV_PNG[n]||(BASE+"nav-"+n+".png?v="+VER);
const pngIcon=(name,cls)=>'<span class="'+(cls||"k2f-ic")+' k2f-png-ic" aria-hidden="true" style="-webkit-mask-image:url(&quot;'+navPngUrl(name)+'&quot;);mask-image:url(&quot;'+navPngUrl(name)+'&quot;)"></span>';
const maskUrl=name=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(I[name]||I.info)+"</svg>")+'")';

/* Filled menu glyphs used by More / Settings. These deliberately mirror the
   soft blue-circle icon language from the approved UI reference while leaving
   the app's labels and behavior untouched. */
const RF={
leaf:'<path d="M4.2 19.7C4.3 11 9.7 5.1 20.2 4.1c-.7 9.9-5.8 15.2-13.8 15.6 2.5-3.9 5.7-6.8 9.5-9.1-4.8 1.9-8.6 5-11.7 9.1Z"/>',
home:'<path d="M2.4 11.2 12 3.2l9.6 8h-2.7v9.1h-5.1v-5.8h-3.6v5.8H5.1v-9.1H2.4Z"/>',
cart:'<path d="M3 4.5h2.5l2.1 9.7h10.2l2.3-7.3H6.1l-.5-2.4H3Zm6 11.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8.1 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>',
book:'<path d="M4 4.7c0-1 .8-1.7 1.8-1.7h5.3v15.8H6.2c-.9 0-1.7.3-2.2.9v-15Zm16 0c0-1-.8-1.7-1.8-1.7h-5.3v15.8h4.9c.9 0 1.7.3 2.2.9v-15Z"/>',
scale:'<path d="M11 3h2v17h4v2H7v-2h4V3Zm-6 3h14v2H5V6Zm0 2 3 6H2l3-6Zm14 0 3 6h-6l3-6ZM2 14h6c-.2 2-1.3 3-3 3s-2.8-1-3-3Zm14 0h6c-.2 2-1.3 3-3 3s-2.8-1-3-3Z"/>',
music:'<path d="M9 5.3 20 3v12.3a3.2 3.2 0 1 1-2-3V7.1l-7 1.4v8.8a3.2 3.2 0 1 1-2-3V5.3Z"/>',
users:'<circle cx="9" cy="8" r="3.2"/><path d="M2.3 20c.4-3.8 3-6 6.7-6s6.3 2.2 6.7 6H2.3Z"/><circle cx="17.3" cy="8.5" r="2.6"/><path d="M15.1 14.7c3.8-.7 6.2 1.4 6.6 5.3h-4.4c-.2-2.1-.9-3.8-2.2-5.3Z"/>',
phone:'<path d="M7 2.4h10a2 2 0 0 1 2 2v15.2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4.4a2 2 0 0 1 2-2Zm2 2v13.8h6V4.4H9Zm2.1 15h1.8v1h-1.8v-1Z"/>',
user:'<circle cx="12" cy="7.8" r="4.2"/><path d="M3.7 21c.5-4.6 3.6-7 8.3-7s7.8 2.4 8.3 7H3.7Z"/>',
userplus:'<circle cx="9" cy="8" r="3.7"/><path d="M2 20.5c.5-4.1 3.2-6.3 7-6.3s6.5 2.2 7 6.3H2Z"/><path d="M18 7v3h-3v2h3v3h2v-3h3v-2h-3V7h-2Z"/>',
heart:'<path d="M12 21S3.2 15.9 3.2 9.4A5.1 5.1 0 0 1 12 6a5.1 5.1 0 0 1 8.8 3.4C20.8 15.9 12 21 12 21Z"/>',
run:'<circle cx="15.5" cy="4.2" r="2.2"/><path d="m10.5 7.2 4.1 1.3 2.5 3.7 3 .8-.7 2-4-1.1-1.9-2.6-1.3 4 3.2 2.3-1.3 4.2H11l.8-3-3-1.9-2.4 4H3.5l3.9-6.4 2.6-1.6-2-1.7-3 1.7-1-1.8 4.4-2.6 2.1.3Z"/>',
drop:'<path d="M12 2.7S5.2 10 5.2 14.7a6.8 6.8 0 0 0 13.6 0C18.8 10 12 2.7 12 2.7Z"/>',
bell:'<path d="M12 2.8a6.1 6.1 0 0 0-6.1 6.1v5.4L3.8 18h16.4l-2.1-3.7V8.9A6.1 6.1 0 0 0 12 2.8Zm-2.4 16.5h4.8a2.5 2.5 0 0 1-4.8 0Z"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.4 5.3-5.2 2.3 2.3-5.3 5.3-2.3Z" fill="#fff"/>',
star:'<path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L12 2.8Z"/>',
moon:'<path d="M19.8 14.1A8.4 8.4 0 0 1 9.9 4.2a7.2 7.2 0 1 0 9.9 9.9Z"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.3" fill="#e6efff"/><circle cx="12" cy="12" r="2.2"/><path d="M13 3h7v7h-2V6.4l-4.6 4.5-1.4-1.4L16.6 5H13V3Z"/>',
ruler:'<path d="m4.2 16.3 11-11 4.6 4.6-11 11H4.2v-4.6Zm5.2-.9 1.3 1.3 1.4-1.4-1.3-1.3-1.4 1.4Zm3-3 1.3 1.3 1.4-1.4-1.3-1.3-1.4 1.4Zm3-3 1.3 1.3 1.4-1.4L16.8 8l-1.4 1.4Z"/>',
shield:'<path d="M12 2.5 20 6v5.5c0 5.1-3.1 8.4-8 10-4.9-1.6-8-4.9-8-10V6l8-3.5Zm-1.2 12.8 5-5-1.5-1.5-3.5 3.5-1.7-1.7-1.5 1.5 3.2 3.2Z"/>',
file:'<path d="M6 2.8h8l4 4v14.4H6V2.8Zm7 1.8v3.2h3.2L13 4.6ZM8.5 11h7v1.8h-7V11Zm0 4h7v1.8h-7V15Z"/>',
backup:'<path d="M7.8 18.5H18a4 4 0 0 0 .5-8A6.4 6.4 0 0 0 6.2 9 4.8 4.8 0 0 0 7.8 18.5Zm4.2-8 4 4h-2.6v4h-2.8v-4H8l4-4Z"/>',
trash:'<path d="M7 7h10l-.8 14H7.8L7 7Zm2-4h6l1 2h4v2H4V5h4l1-2Zm1 6v9h2V9h-2Zm4 0v9h2V9h-2Z"/>',
calendar:'<path d="M5 4h2V2h2v2h6V2h2v2h2.5A2.5 2.5 0 0 1 22 6.5V21H2V6.5A2.5 2.5 0 0 1 4.5 4H5Zm-1 6v9h16v-9H4Z"/>',
cap:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 3.2v4.4c2.8 2.2 9.2 2.2 12 0v-4.4l-6 3-6-3Zm14-1.2v6h2v-7l-2 1Z"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M10.2 9.2c.2-1.8 1.4-3 3.3-3 2 0 3.4 1.2 3.4 3 0 1.7-.9 2.5-2.2 3.3-1.1.7-1.5 1.2-1.5 2.3h-2.1c0-1.9.6-2.8 2.1-3.8 1-.6 1.5-1 1.5-1.8 0-.7-.5-1.2-1.3-1.2-.9 0-1.4.5-1.5 1.4l-1.7-.2Zm2.1 7.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z" fill="#fff"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M11 10.3h2V18h-2v-7.7Zm0-4h2v2h-2v-2Z" fill="#fff"/>',
dots:'<circle cx="6" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="18" cy="12" r="2.2"/>'
};
const rowSvgIcon=name=>'<svg class="k2f-ic k2f-row-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+(RF[name]||RF.info)+'</svg>';


/* Nav + page-title icons are pure CSS masks so app re-renders can't remove them. */
(function iconCss(){
const png=n=>'url("'+navPngUrl(n)+'")';
const nav={homePage:"home",mealsPage:"meals",exercisePage:"exercise",progressPage:"progress",morePage:"more",settingsPage:"settings"};
const title={mealsPage:png("meals"),exercisePage:png("exercise"),progressPage:png("progress"),morePage:maskUrl("dots"),settingsPage:png("settings"),analyticsPage:maskUrl("leaf"),profilePage:maskUrl("user"),monitoringPage:maskUrl("heart"),challengePage:maskUrl("calendar")};
let css="";
for(const k in nav)css+='html.k2-fresh body #bottomNav button[data-page="'+k+'"] .icon::before{-webkit-mask-image:'+png(nav[k])+';mask-image:'+png(nav[k])+"}";
css+='html.k2-fresh body #bottomNav button[data-page="analyticsPage"] .icon::before{-webkit-mask-image:'+maskUrl("leaf")+';mask-image:'+maskUrl("leaf")+"}";
css+='html.k2-fresh body #bottomNav #k2NavInteraction .icon::before{-webkit-mask-image:'+png("interaction")+';mask-image:'+png("interaction")+"}";
for(const k in title)css+="html.k2-fresh body #"+k+" .subpage-title-row .subpage-nav-icon::before{-webkit-mask-image:"+title[k]+";mask-image:"+title[k]+"}";
const st=document.createElement("style");st.id="k2-fresh-icon-masks";st.textContent=css;document.head.appendChild(st);
})();

/* ---------- More / Settings menu rows: leading emoji -> icon circle ---------- */
const ROW_ICONS=[[/nutrient/i,"leaf"],[/household/i,"home"],[/shopping/i,"cart"],[/recipe/i,"book"],[/music/i,"music"],[/compare/i,"scale"],[/circle/i,"users"],[/guest/i,"userplus"],[/tutorial/i,"cap"],[/about/i,"info"],[/goals?/i,"target"],[/units?|measurement/i,"ruler"],[/privacy/i,"shield"],[/subscription|billing/i,"star"],[/app version|version information/i,"info"],[/key2app/i,"phone"],[/profile/i,"user"],[/monitor/i,"heart"],[/exercise/i,"run"],[/hydration/i,"drop"],[/notification|reminder/i,"bell"],[/compass/i,"compass"],[/pal/i,"star"],[/twilight|astrology/i,"moon"],[/challenge/i,"target"],[/terms/i,"file"],[/backup/i,"backup"],[/reset|delete/i,"trash"],[/today.?s reminders/i,"calendar"],[/support|help/i,"help"]];
function decorateRows(){
qa("#morePage .settings-menu-card, #settingsPage .settings-menu-card").forEach(card=>{
const strong=q(":scope > div > strong",card);if(!strong)return;
if(card.querySelector(":scope > .k2f-row-ic"))return;
const label=(strong.textContent||"").trim();
let icon="info";for(const[re,n]of ROW_ICONS)if(re.test(label)){icon=n;break}
// strip the leading emoji/symbol text (only the first text node's leading non-letter run)
const tn=Array.from(strong.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());
if(tn)tn.textContent=tn.textContent.replace(/^[\s -⯿☀-➿️‍◎\u{1F000}-\u{1FAFF}]+/u,"");
const ic=document.createElement("span");ic.className="k2f-row-ic";ic.setAttribute("aria-hidden","true");ic.innerHTML=icon==="run"?pngIcon("exercise","k2f-ic k2f-row-svg"):rowSvgIcon(icon);
card.insertBefore(ic,card.firstChild);card.classList.add("k2f-row");
});
}

/* ---------- Home: period toggle, plan/projection arcs, pills, today row ---------- */
let period="week";
try{const p=sessionStorage.getItem("k2FreshHomePeriod");if(p==="week"||p==="month"||p==="six")period=p}catch(_e){}
const ANCH=[[-4,.025],[-3,.135],[-2,.255],[-1,.375],[0,.5],[1,.625],[2,.745],[3,.865],[4,.975]];
function tFor(u){const n=Math.max(-4,Math.min(4,Number(u)||0));for(let i=0;i<ANCH.length-1;i++){const a=ANCH[i],b=ANCH[i+1];if(n<=b[0]){const f=(n-a[0])/(b[0]-a[0]||1);return a[1]+(b[1]-a[1])*f}}return .975}
const num=v=>{const n=Number(v);return Number.isFinite(n)?n:NaN};
function heldWeekly(){const h=num(window.__key2CompassDisplayedProjection),l=num(window.__key2LiveWeeklyProjection);return Number.isFinite(h)?h:l}
function goalType(){return String(safe(()=>state.profile.goalType)||"weight-loss")}
function planWeeklySigned(){/* positive = loss per week, matching the app's projection convention */
const t=goalType();if(t==="maintain")return 0;
const w=num(safe(()=>typeof personalizedWeeklyTarget==="function"?personalizedWeeklyTarget():NaN));
if(!Number.isFinite(w)||w<=0)return NaN;return/gain|bulk|muscle/i.test(t)?-w:w}

function periodChange(path,days){const r=path&&Array.isArray(path.periods)?path.periods.find(x=>Number(x&&x.days)===days):null;const c=num(r&&r.change);return c}
function parseChip(id){const t=String(($(id)||{}).textContent||"").replace("−","-").replace("+","");const n=parseFloat(t);return Number.isFinite(n)?n:NaN}
function values(){/* displayed sign: negative = loss (matches compass scale) */
const out={week:{plan:NaN,proj:NaN},month:{plan:NaN,proj:NaN},six:{plan:NaN,proj:NaN}};
const live=heldWeekly(),plan=planWeeklySigned();
if(Number.isFinite(live))out.week.proj=-live;
if(Number.isFinite(plan))out.week.plan=-plan;
/* 1 Month / 6 Months look forward from today: this week counts at its projected pace,
   the remaining weeks at the plan's weekly rate. Plan = weekly plan target over the same span. */
/* K2-1238P-15-mstr: the Plan ends at the target weight (the Plan line stops there), so 1 Month / 6 Months count Plan's rate only
   up to the plan's last day; after that Plan's rate is zero for both Plan and Projection. */
const remain=safe(()=>{const dur=Number(state.durationDays);const sd=typeof key2TrackingStartDate==="function"?key2TrackingStartDate():new Date(String(state.profile.startDate)+"T00:00:00");const s0=new Date(sd);s0.setHours(0,0,0,0);const t0=new Date();t0.setHours(0,0,0,0);const el=Math.round((t0-s0)/864e5);return dur>0&&Number.isFinite(el)?Math.max(0,dur-el):Infinity});const rem=Number.isFinite(remain)?remain:Infinity;
const span=(days)=>{const pd=Math.min(days,rem),rest=Math.max(0,Math.min(days,rem)-7);return{plan:Number.isFinite(plan)?-(plan*pd/7):NaN,proj:Number.isFinite(live)?-(live+(Number.isFinite(plan)?plan:live)*rest/7):NaN}};
out.month=span(30);out.six=span(183);/* K2-0942P-18-mstr (owner, Nov 18 2026): 1 Month = the current 28-day period, 6+ Months = plan start to target (cumulative), from the Worker */const pp2=window.__k2PeriodProjection;if(pp2&&pp2.v2&&pp2.month&&pp2.six){out.month={plan:-Number(pp2.month.plan),proj:-Number(pp2.month.proj)};out.six={plan:-Number(pp2.six.plan),proj:-Number(pp2.six.proj)}}
return out}
function fmt(v,dec){if(!Number.isFinite(v))return"—";const n=Math.abs(v)<Math.pow(10,-dec)/2?0:v;return(n<0?"−":n>0?"+":"")+Math.abs(n).toFixed(dec)}
function niceMax(p){/* k2v222: the dial ends at 4 equal steps that just cover the larger of Plan and Projection (This Week stays at 1-lb steps up to 4) */const m=Math.max(Math.abs(p.plan)||0,Math.abs(p.proj)||0);const steps=[1,2,3,5,10,15,20,25,50,75,100,150,200,250];for(const s of steps)if(m<=s*4+1e-9)return s*4;return steps[steps.length-1]*4}
let geo=null;
function readGeo(){const f=$("k2SilverCompassArcFull");if(!f)return null;const m=String(f.getAttribute("d")||"").match(/M\s*([\d.-]+)\s+([\d.-]+)\s*A\s*([\d.]+)\s+([\d.]+)\s+[\d.]+\s+[01]\s+[01]\s+([\d.-]+)\s+([\d.-]+)/);if(!m)return null;let ty=0;ty=window.__k2ArcTy?window.__k2ArcTy(f):0;const sw=parseFloat(getComputedStyle(f).strokeWidth)||22.3;return{cx:(+m[1]+ +m[5])/2,cy:+m[2]+ty,rx:+m[3],ry:+m[4],sw}}
function pt(t,d){const g=geo,th=Math.PI*(1-Math.max(0,Math.min(1,t))),c=Math.cos(th),s=Math.sin(th);const nx=g.ry*c,ny=-g.rx*s,L=Math.hypot(nx,ny)||1;return[g.cx+g.rx*c+d*nx/L,g.cy-g.ry*s+d*ny/L]}
function arcD(t0,t1,d){const pts=[];const n=Math.max(2,Math.round(Math.abs(t1-t0)*80));for(let i=0;i<=n;i++){const p=pt(t0+(t1-t0)*i/n,d);pts.push((i?"L":"M")+p[0].toFixed(2)+" "+p[1].toFixed(2))}return pts.join(" ")}
function mk(tag,attrs,parent){const n=document.createElementNS(NS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);if(parent)parent.appendChild(n);return n}
function ensureArcs(){const svg=q("#homePage .weekGauge>svg.gaugeSvg");if(!svg)return null;let g=$("k2fArcs");if(g&&g.isConnected)return g;geo=readGeo();if(!geo)return null;
g=mk("g",{id:"k2fArcs","aria-hidden":"true"});
const anchor=$("k2ScaleLabels")||$("k2InbandValue");if(anchor&&anchor.parentNode===svg)svg.insertBefore(g,anchor);else svg.appendChild(g);
const w=geo.sw*.485,off=geo.sw*.25;geo.bw=w;geo.off=off;
mk("path",{class:"k2f-track k2f-track-plan",d:arcD(.025,.975,off),"stroke-width":w},g);
mk("path",{class:"k2f-track k2f-track-proj",d:arcD(.025,.975,-off),"stroke-width":w},g);
mk("path",{id:"k2fPlanArc",class:"k2f-arc k2f-arc-plan",d:"","stroke-width":w,pathLength:"1"},g);
mk("path",{id:"k2fProjArc",class:"k2f-arc k2f-arc-proj",d:"","stroke-width":w,pathLength:"1"},g);
mk("circle",{id:"k2fPlanArcCap",class:"k2f-arc-cap k2f-arc-plan-cap",r:(w/2).toFixed(2),cx:"-99",cy:"-99"},g);
mk("circle",{id:"k2fProjArcCap",class:"k2f-arc-cap k2f-arc-proj-cap",r:(w/2).toFixed(2),cx:"-99",cy:"-99"},g);
mk("path",{id:"k2fPlanTextPath",d:"",fill:"none",stroke:"none"},g);mk("path",{id:"k2fProjTextPath",d:"",fill:"none",stroke:"none"},g);
[["k2fPlanArcText","k2fPlanTextPath","k2f-arc-text-plan"],["k2fProjArcText","k2fProjTextPath","k2f-arc-text-proj"]].forEach(([id,pid,cls])=>{const t=mk("text",{id,class:"k2f-arc-text "+cls,"dominant-baseline":"central","font-size":(w*.9).toFixed(2)},g);const tp=mk("textPath",{href:"#"+pid,startOffset:"0"},t);tp.textContent=""});
mk("path",{class:"k2f-zero",d:arcD(.4985,.5015,0),"stroke-width":geo.sw*.9},g);
mk("g",{id:"k2fScale"},g);cloneScale();
{const z=pt(.5,0),zg=mk("g",{id:"k2fZero"},g);mk("circle",{class:"k2f-zero-dot",cx:z[0].toFixed(2),cy:z[1].toFixed(2),r:(geo.sw*.3).toFixed(2)},zg);mk("text",{class:"k2f-zero-text",x:z[0].toFixed(2),y:(z[1]+.3).toFixed(2),"text-anchor":"middle","dominant-baseline":"central"},zg).textContent="0";}
{const ends=mk("g",{id:"k2fEnds"},g),seg=.016;
mk("path",{class:"k2f-end k2f-end-loss",d:arcD(0,seg,0),"stroke-width":geo.sw},ends);
mk("path",{class:"k2f-end k2f-end-gain",d:arcD(1-seg,1,0),"stroke-width":geo.sw},ends);
const pl=pt(seg/2,0),pr=pt(1-seg/2,0);
mk("text",{class:"k2f-end-sym k2f-end-sym-loss",x:pl[0].toFixed(2),y:pl[1].toFixed(2),"text-anchor":"middle","dominant-baseline":"central"},ends).textContent="−";
mk("text",{class:"k2f-end-sym k2f-end-sym-gain",x:pr[0].toFixed(2),y:pr[1].toFixed(2),"text-anchor":"middle","dominant-baseline":"central"},ends).textContent="+";}
return g}
function cloneScale(){const labels=$("k2fScale");if(!labels||labels.childNodes.length||!geo)return;
for(let i=0;i<9;i++){const u=i-4,p=pt(tFor(u),geo.sw/2+8);mk("text",{x:p[0].toFixed(2),y:p[1].toFixed(2),"text-anchor":"middle","dominant-baseline":"central",class:"k2f-scale-label"+(u===0?" k2f-scale-zero":""),"data-i":String(i),transform:"translate(0 3)"},labels).textContent=u===0?"0":(u<0?"−":"+")+Math.abs(u)}}
function scaleLabels(max){cloneScale();const labels=qa("#k2fScale text");if(labels.length!==9)return;const step=max/4;labels.forEach((t,i)=>{const v=(i-4)*step;const s=Math.abs(v)<1e-9?"0":(v<0?"−":"+")+(Number.isInteger(v)?String(Math.abs(v)):Math.abs(v).toFixed(1));if(t.textContent!==s)t.textContent=s})}
function setArc(id,v,max,label){const el=$(id);if(!el||!geo)return;if(id==="k2fProjArc"&&magOn&&label&&String(label).indexOf("Cal")<0&&String(label).indexOf("\u00b7")<0)label=magText;const plan=id==="k2fPlanArc",d0=plan?geo.off:-geo.off,cap=$(plan?"k2fPlanArcCap":"k2fProjArcCap"),tp=$(plan?"k2fPlanTextPath":"k2fProjTextPath"),tx=$(plan?"k2fPlanArcText":"k2fProjArcText");
if(!Number.isFinite(v)||Math.abs(v)<.005){el.setAttribute("d","");el.classList.add("k2f-empty");if(cap){cap.setAttribute("cx","-99");cap.setAttribute("cy","-99")}if(tp)tp.setAttribute("d",arcD(.385,.62,d0));if(tx&&tx.firstChild)tx.firstChild.textContent=label||"";return}
const u=Math.max(-4,Math.min(4,v/max*4)),te=tFor(u),dir=te<.5?-1:1;
/* K2 capsules: the Plan bar keeps its span, but its zero end is rounded and the curve ends right at the zero;
   the Projection is a capsule just around its value, sitting at the value's spot on the dial */
let sw=13.7;try{sw=parseFloat(getComputedStyle(el).strokeWidth)||sw}catch(_e){}
const AL=arcLen(d0)||300,capT=(sw/2)/AL,tpath=tx&&tx.firstChild;if(tpath)tpath.textContent=label||"";
let txtLen=0;try{txtLen=tx.getComputedTextLength()}catch(_e){}
let t0=.5+dir*capT,capsule=false;
if(!plan&&txtLen>0){const spanT=Math.max(0,(txtLen+12-sw)/AL);if(Math.abs(te-.5)>spanT/2+2*capT||magOn){t0=Math.max(.02,Math.min(.98,te-dir*spanT));capsule=true}}
if(Math.abs(te-.5)<=capT*2.2)t0=.5;
let te2=te;if(capsule){/* k2v218: the Projection capsule is centred on its value, so it sits exactly where the projection is */const half=Math.abs(te-t0)/2;t0=te-dir*half;te2=te+dir*half;const lo0=Math.min(t0,te2),hi0=Math.max(t0,te2);let sh=0;if(lo0<.02)sh=.02-lo0;else if(hi0>.98)sh=.98-hi0;t0+=sh;te2+=sh}const d=arcD(t0,te2,d0);el.style.setProperty("stroke-linecap",(t0===.5)?"butt":"round","important");
if(el.getAttribute("d")!==d){el.classList.remove("k2f-drawn");el.setAttribute("d",d);el.getBoundingClientRect();requestAnimationFrame(()=>el.classList.add("k2f-drawn"))}el.classList.remove("k2f-empty");
if(cap){const p=pt(te,d0);cap.setAttribute("cx",p[0].toFixed(2));cap.setAttribute("cy",p[1].toFixed(2))}
if(tp&&tx&&tpath){tx.classList.remove("k2f-arc-text-out");tpath.removeAttribute("text-anchor");tx.removeAttribute("text-anchor");
if(capsule){const lo=Math.min(t0,te2)-capT,hi=Math.max(t0,te2)+capT;tp.setAttribute("d",arcD(Math.max(.01,lo),Math.min(.99,hi),d0));tpath.setAttribute("startOffset","50%");tx.setAttribute("text-anchor","middle");return}
const a=Math.min(te,.5),b=Math.max(te,.5);tp.setAttribute("d",arcD(Math.max(.02,a-.004),Math.min(.98,Math.max(b,a+.24)),d0));tpath.setAttribute("startOffset",u<0?"6":"4");
let fits=true;try{const barLen=el.getTotalLength(),tl=tx.getComputedTextLength();fits=tl+6<=barLen+sw}catch(_e){}
if(!fits){tx.classList.add("k2f-arc-text-out");const gap=.012;
if(te<.5){tp.setAttribute("d",arcD(.02,Math.max(.03,te-gap),d0));tpath.textContent=(label||"")+" ▸";tpath.setAttribute("startOffset","100%");tx.setAttribute("text-anchor","end")}
else{tp.setAttribute("d",arcD(Math.min(.97,te+gap),.98,d0));tpath.textContent="◂ "+(label||"");tpath.setAttribute("startOffset","0");tx.setAttribute("text-anchor","start")}}}}
function ensureHomeUi(){const gauge=q("#homePage .weekGauge");if(!gauge)return false;
if(!$("k2fPeriod")){const seg=document.createElement("div");seg.id="k2fPeriod";seg.className="k2f-seg";seg.setAttribute("role","tablist");seg.setAttribute("aria-label","Projection period");
[["week","This Week"],["month","1 Month"],["six","6+ Months"]].forEach(([k,l])=>{const b=document.createElement("button");b.type="button";b.dataset.k2fPeriod=k;b.setAttribute("role","tab");b.textContent=l;b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();period=k;try{sessionStorage.setItem("k2FreshHomePeriod",k)}catch(_e){}last="";renderHome()});seg.appendChild(b)});
gauge.insertBefore(seg,gauge.firstChild)}
if(!$("k2fPills")){const row=document.createElement("div");row.id="k2fPills";row.className="k2f-pills";
row.innerHTML='<div class="k2f-pill k2f-pill-plan" role="button" tabindex="0" data-k2f-pill="plan"><span class="k2f-pill-tag">'+svgIcon("target","k2f-pill-ic")+'Plan</span><span class="k2f-pill-val"><b id="k2fPlanVal">—</b> <small>Lbs.</small></span><span class="k2f-dots" data-k2f-info="plan" aria-label="What is Plan?">•••</span></div><div class="k2f-pill k2f-pill-proj" role="button" tabindex="0" data-k2f-pill="proj"><span class="k2f-pill-tag">Projection</span><span class="k2f-pill-val"><b id="k2fProjVal">—</b> <small>Lbs.</small></span><span class="k2f-dots" data-k2f-info="proj" aria-label="What is Projection?">•••</span></div>';
const svg=q(":scope>svg.gaugeSvg",gauge);if(svg&&svg.nextSibling)gauge.insertBefore(row,svg.nextSibling);else gauge.appendChild(row);
row.addEventListener("click",e=>{const pill=e.target.closest(".k2f-pill");if(!pill)return;e.preventDefault();e.stopPropagation();const kind=pill.dataset.k2fPill;
if(e.target.closest(".k2f-dots")||kind==="plan"){safe(()=>window.key2OpenCompassCapsuleInfo&&window.key2OpenCompassCapsuleInfo(kind));return}
/* projection pill body: open the same detail the app already offers for this period */
safe(()=>window.key2OpenCompassCapsuleInfo&&window.key2OpenCompassCapsuleInfo("proj"))},true);
row.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest(".k2f-pill")){e.preventDefault();e.target.click()}})}
if(!$("k2fToday")){const home=$("homePage");const box=document.createElement("div");box.id="k2fToday";box.className="k2f-today";
box.innerHTML='<div class="k2f-today-head" aria-hidden="true"><span class="k2f-today-rule"></span><span class="k2f-today-pill">Today</span><span class="k2f-today-rule"></span></div><div class="k2f-today-grid"><button type="button" class="k2f-mini k2f-mini-meals" data-k2f-go="mealsPage"><span class="k2f-mini-ic">'+svgIcon("meals")+'</span><span class="k2f-mini-body"><span class="k2f-mini-title">Meals</span><span class="k2f-mini-num"><b id="k2fMealsUsed">—</b><small id="k2fMealsPlan"></small></span><span class="k2f-mini-bar"><i id="k2fMealsBar"></i></span></span></button><button type="button" class="k2f-mini k2f-mini-ex" data-k2f-go="exercisePage"><span class="k2f-mini-ic">'+pngIcon("exercise")+'</span><span class="k2f-mini-body"><span class="k2f-mini-title">Exercise</span><span class="k2f-mini-num"><b id="k2fExToday">—</b><small> Cal</small></span></span></button></div>';
box.addEventListener("click",e=>{const b=e.target.closest("[data-k2f-go]");if(!b)return;e.preventDefault();const nav=q('#bottomNav button[data-page="'+b.dataset.k2fGo+'"]');if(nav)nav.click()});
gauge.parentNode.insertBefore(box,gauge.nextSibling);if(home&&box.parentNode!==home)home.appendChild(box)}
ensureArcs();return true}
let last="",lastPeriod="",lastProj=NaN,tapArmedUntil=0,armBase=NaN,armPeriod="",magnifying=false,magTimer=0,barAnim=0,shown=NaN;
/* Activity circle tapped: if the app then moves the Projection (new activity), that move is shown magnified.
   No change after the tap (nothing new logged) = no callout. */
/* Listens on window (capture) so the activity menu, which stops the hub tap at document level, cannot block it.
   Picking a pending activity from the menu also arms it, so a pause in the menu does not lose the callout. */
function armMagnify(){if(magnifying)return;armPeriod=lastPeriod;armBase=lastProj;tapArmedUntil=Date.now()+10000;const iv=setInterval(()=>{safe(renderHome);if(!(Date.now()<tapArmedUntil))clearInterval(iv)},150)}
window.addEventListener("click",e=>{const t=e.target;if(!t||!t.closest)return;if(t.closest("#key2HomeCompassUpdateHub")||(t.closest(".k2-home-activity-selector-0936 .k2-activity-selector-item-1530")&&!t.closest(".k2-activity-selector-time-1530")))armMagnify()},true);
let arcLenCache={};function arcLen(d){const k=d.toFixed(1);if(arcLenCache[k])return arcLenCache[k];let L=0,p0=pt(0,d);for(let i=1;i<=200;i++){const p1=pt(i/200,d);L+=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);p0=p1}return arcLenCache[k]=L}
/* Magnified value: a capsule curved along the dial (same center as the arc), with a short tick down to the bar's tip */
/* K2 magnify-in-place: no separate bubble. Once the change settles, the Projection capsule itself grows and reads
   "+X Cal · +Y Lbs." for 2 seconds, then returns to the projection value. */
let magOn=false,magText="",magShowT=0,magOffT=0,magPend=null;
function recentCal(){try{const lc=window.__k2LastSignedCal;return!!(lc&&lc.v&&Date.now()-lc.at<30000&&!lc.used)}catch(_e){return false}}
function callout(v,max,dec,label){magPend={v:v,max:max,dec:dec,label:String(label||"")};clearTimeout(magShowT);magShowT=setTimeout(showMagCap,650)}
function showMagCap(){const p=magPend;magPend=null;if(!p)return;let cal="";try{const lc=window.__k2LastSignedCal;if(lc&&lc.v&&Date.now()-lc.at<30000){cal=(lc.v<0?"\u2212":"+")+Math.abs(Math.round(lc.v)).toLocaleString()+" Cal \u00b7 ";lc.used=true}}catch(_e){}
 const zero=/^[+\u2212-]?0(?:\.0+)?$/.test(p.label);if(zero&&!cal)return;
 magText=cal+p.label+" Lbs.";magOn=true;const g=$("k2fArcs");if(g)g.classList.add("k2f-mag");
 setArc("k2fProjArc",p.v,p.max,magText);setTimeout(()=>{if(magOn)setArc("k2fProjArc",p.v,p.max,magText)},300);
 clearTimeout(magOffT);magOffT=setTimeout(()=>{magOn=false;if(g)g.classList.remove("k2f-mag");const cur=Number.isFinite(shown)?shown:p.v;setArc("k2fProjArc",cur,p.max,fmt(cur,p.dec)+" Lbs.");setTimeout(()=>{if(!magOn){const c2=Number.isFinite(shown)?shown:p.v;setArc("k2fProjArc",c2,p.max,fmt(c2,p.dec)+" Lbs.")}},320)},4000)}
function calloutOld(v,max,dec,label){const g=$("k2fArcs");if(!g||!geo)return;let c=$("k2fCallout");
if(!c){c=mk("g",{id:"k2fCallout",class:"k2f-callout"},g);mk("path",{class:"k2f-callout-tick",fill:"none"},c);mk("path",{class:"k2f-callout-edge",fill:"none"},c);mk("path",{class:"k2f-callout-fill",fill:"none"},c);mk("path",{id:"k2fCalloutPath",fill:"none",stroke:"none"},c);const t=mk("text",{class:"k2f-callout-text","dominant-baseline":"central","text-anchor":"middle"},c);mk("textPath",{href:"#k2fCalloutPath",startOffset:"50%"},t)}
c.classList.remove("k2f-out");const u=Math.max(-4,Math.min(4,v/max*4)),t=tFor(u),o=geo.sw/2,h=19,rad=o+10+h/2,L=arcLen(rad);
const tp=c.querySelector("textPath");tp.textContent=(label!=null?label:fmt(v,dec))+" Lbs.";
let tw=58;try{c.querySelector("#k2fCalloutPath").setAttribute("d",arcD(.3,.7,rad));tw=c.querySelector("text").getComputedTextLength()||58}catch(_e){}
const span=(Math.max(46,tw+10))/L,half=span/2+(h/2)/L;
/* keep the capsule on the screen near the dial's low ends */
let lo=0,hi=1;for(let i=0;i<=100;i++){const x=pt(i/100,rad)[0];if(x>=-6){lo=i/100;break}}for(let i=100;i>=0;i--){const x=pt(i/100,rad)[0];if(x<=326){hi=i/100;break}}
const ctr=Math.max(lo+half,Math.min(hi-half,t)),t0=ctr-span/2,t1=ctr+span/2,d=arcD(t0,t1,rad);
c.querySelector("#k2fCalloutPath").setAttribute("d",d);c.querySelector(".k2f-callout-edge").setAttribute("d",d);c.querySelector(".k2f-callout-fill").setAttribute("d",d);
c.querySelector(".k2f-callout-edge").setAttribute("stroke-width",(h+2.4).toFixed(1));c.querySelector(".k2f-callout-fill").setAttribute("stroke-width",String(h));
/* tick: straight out from the bar's tip; if the capsule had to slide along the dial, the tick follows the dial to its end */
const a=pt(t,o+.5),inside=t>=t0&&t<=t1;let td="M"+a[0].toFixed(1)+" "+a[1].toFixed(1);if(inside){const b=pt(t,o+10);td+=" L"+b[0].toFixed(1)+" "+b[1].toFixed(1)}else{const te=t<t0?t0+(h/2)/L:t1-(h/2)/L,e=pt(te,rad-h/2);td+=" "+arcD(t,te,o+5).replace(/^M/,"L")+" L"+e[0].toFixed(1)+" "+e[1].toFixed(1)}
c.querySelector(".k2f-callout-tick").setAttribute("d",td)}
/* Projection bar glides to a new value (callout optional) */
let magBase=NaN;
function glide(from,to,max,dec,withCallout){cancelAnimationFrame(barAnim);if(withCallout){if(!magnifying||!Number.isFinite(magBase))magBase=from;magnifying=true;clearTimeout(magTimer);clearTimeout(window.__k2CalloutShowT);const oc=$("k2fCallout");if(oc)oc.classList.add("k2f-out")}const t0=performance.now(),dur=Math.abs(to-from)>.004?1100:350;
const step=now=>{const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3),v=from+(to-from)*e;shown=v;setArc("k2fProjArc",v,max,fmt(v,dec)+" Lbs.");
if(k<1){barAnim=requestAnimationFrame(step);return}setArc("k2fProjArc",to,max,fmt(to,dec)+" Lbs.");if(!withCallout)return;clearTimeout(window.__k2CalloutShowT);window.__k2CalloutShowT=setTimeout(()=>{let cp="";try{const lc=window.__k2LastSignedCal;if(lc&&Date.now()-lc.at<15000&&lc.v)cp=(lc.v<0?"\u2212":"+")+Math.abs(lc.v).toLocaleString()+" Cal \u00b7 "}catch(_e){}callout(to,max,dec,fmt(to-magBase,dec));
magTimer=setTimeout(()=>{const c=$("k2fCallout");if(c)c.classList.add("k2f-out");setTimeout(()=>{const c2=$("k2fCallout");if(c2&&c2.classList.contains("k2f-out"))c2.remove();magnifying=false;magBase=NaN},520)},6e3)},300)};
barAnim=requestAnimationFrame(step)}
/* K2-MAG-LIVE: the magnified bubble appears the moment the Projection starts to move (no wait for the needle
   animation or a pause), counts the change up/down in step with it, and holds once the value settles. */
let magLoop=0,magMax=NaN,magDec=2,magLast=NaN;
function hideMag(){const c=$("k2fCallout");if(c)c.classList.add("k2f-out");setTimeout(()=>{const c2=$("k2fCallout");if(c2&&c2.classList.contains("k2f-out"))c2.remove();if(!$("k2fCallout")){magnifying=false;magBase=NaN;cancelAnimationFrame(magLoop)}},520)}
function magTick(v,max,dec){if(!Number.isFinite(v))return;magMax=max;magDec=dec;magLast=v;shown=v;setArc("k2fProjArc",v,max,fmt(v,dec)+" Lbs.");safe(()=>callout(v,max,dec,fmt(v-magBase,dec)));clearTimeout(magTimer);magTimer=setTimeout(hideMag,4e3)}
function startMag(base,v,max,dec){cancelAnimationFrame(barAnim);clearTimeout(window.__k2CalloutShowT);if(!magnifying||!Number.isFinite(magBase))magBase=base;magnifying=true;const oc=$("k2fCallout");if(oc)oc.classList.remove("k2f-out");magTick(v,max,dec);cancelAnimationFrame(magLoop);
const loop=()=>{if(!magnifying)return;const p=safe(()=>values()[period]);const v2=p&&p.proj;if(Number.isFinite(v2)&&v2!==magLast){lastProj=v2;magTick(v2,magMax,magDec)}magLoop=requestAnimationFrame(loop)};magLoop=requestAnimationFrame(loop)}
function renderHome(){const hp=$("homePage");if(!hp||!ensureHomeUi())return;
qa("#k2fPeriod button").forEach(b=>{const on=b.dataset.k2fPeriod===period;b.classList.toggle("active",on);b.setAttribute("aria-selected",on?"true":"false")});
hp.dataset.k2fPeriod=period;
const all=values(),p=all[period],dec=period==="week"?2:1,max=niceMax(p);
const key=[period,p.plan,p.proj,max].join("|");
if(key!==last){const prevPeriod=lastPeriod,prev=lastProj;last=key;lastPeriod=period;lastProj=p.proj;scaleLabels(max);setArc("k2fPlanArc",p.plan,max,fmt(p.plan,dec)+" Lbs.");
const pv=$("k2fPlanVal"),jv=$("k2fProjVal");if(pv)pv.textContent=fmt(p.plan,dec);if(jv)jv.textContent=fmt(p.proj,dec);
const armed=Date.now()<tapArmedUntil&&armPeriod===period&&Number.isFinite(armBase)&&Number.isFinite(p.proj),moved=armed&&Math.abs(p.proj-armBase)>=Math.pow(10,-dec)/2;
if(moved){tapArmedUntil=0;startMag(armBase,p.proj,max,dec)}
else if(magnifying){/* further updates while the bubble is up (animation frames, server value replacing the quick local one): keep counting */if(prevPeriod===period&&Number.isFinite(p.proj))magTick(p.proj,max,dec)}
else if(prevPeriod===period&&Number.isFinite(prev)&&Number.isFinite(p.proj)&&Math.abs(p.proj-prev)>=Math.pow(10,-dec)/2)glide(Number.isFinite(shown)?shown:prev,p.proj,max,dec,recentCal());
else{cancelAnimationFrame(barAnim);shown=p.proj;setArc("k2fProjArc",p.proj,max,fmt(p.proj,dec)+" Lbs.")}}
safe(renderStrip);safe(showTable);renderToday()}
/* The table's own × collapses it back under the ••• */
document.addEventListener("click",e=>{const x=e.target&&e.target.closest&&e.target.closest("#homePage>.home-meal-bars-card .k2-plan-close");if(!x)return;e.preventDefault();e.stopImmediatePropagation();tableOpen=false;try{sessionStorage.setItem("k2FreshWeekTable","0")}catch(_e){}const st=$("k2fWeekStrip");if(st)st.dataset.sig="";safe(renderStrip);safe(showTable)},true);
/* Comparison only: show the old weekly table under the strip (the app hides it inline). */
function showTable(){const c=q("#homePage>.home-meal-bars-card");if(!c)return;if(period!=="week"||!tableOpen){if(c.style.getPropertyValue("display")!=="none")c.style.setProperty("display","none","important");return}
if(c.style.getPropertyValue("display")!=="block"){c.__k2f=true;c.style.setProperty("display","block","important");c.__k2f=false}
const strip=$("k2fWeekStrip");if(strip&&c.previousElementSibling!==strip)strip.parentNode.insertBefore(c,strip.nextSibling);
if(!c.__k2fObs){c.__k2fObs=new MutationObserver(()=>{if(!c.__k2f&&period==="week"&&tableOpen&&c.style.getPropertyValue("display")!=="block")safe(showTable)});c.__k2fObs.observe(c,{attributes:true,attributeFilter:["style"]})}}
function cleanNum(s){const n=parseFloat(String(s||"").replace(/[^\d.\-−]/g,"").replace("−","-"));return Number.isFinite(n)?n:NaN}
function exerciseCells(){const cells=qa("#exerciseWeekBars .exercisePointDay");let week=0,today=NaN,any=false;cells.forEach(c=>{const v=cleanNum(q(".exercisePointValue",c)&&q(".exercisePointValue",c).textContent);if(Number.isFinite(v)){week+=Math.abs(v);any=true;if(c.classList.contains("today"))today=Math.abs(v)}else if(c.classList.contains("today"))today=0});return{week:any?week:NaN,today,hasCells:cells.length>0}}

/* Today's logged totals, straight from the saved entries (not from the Meals/Exercise projection bars,
   which only update after the activity indicator is tapped). */
function dayKeyOf(v){return safe(()=>typeof key2LocalDayKey==="function"?key2LocalDayKey(v):window.Key2Core.localDayKey(v))}
function rawDate(x,kind){return safe(()=>kind==="meal"&&typeof mealRawDate==="function"?mealRawDate(x):kind==="ex"&&typeof exerciseRawDate==="function"?exerciseRawDate(x):null)||(x&&(x.date||x.loggedAt||x.timestamp))}
function preStart(v){return safe(()=>typeof key2IsPreStartEntry==="function"&&key2IsPreStartEntry(v))===true}
function todayTotals(){const today=dayKeyOf(new Date());let meals=0,ex=0,exWeek=0;
(safe(()=>state.meals)||[]).forEach(m=>{if(!m||m.deleted||m.logged===false)return;if(safe(()=>typeof key2IsStandaloneLeftoverEntry==="function"&&key2IsStandaloneLeftoverEntry(m)))return;const d=rawDate(m,"meal");if(preStart(d)||dayKeyOf(d)!==today)return;meals+=Math.max(0,Number(safe(()=>window.Key2Core.mealCalories(m)))||Number(m.totalCalories||m.entryCalories||m.calories)||0)});
const ws=safe(()=>window.Key2Core.currentWeekWindow(typeof key2TrackingStartDate==="function"?key2TrackingStartDate():(state.profile&&state.profile.startDate)||state.planStart,new Date()));
(safe(()=>state.exercises)||[]).forEach(x=>{if(!x||x.logged===false)return;const d=rawDate(x,"ex");if(preStart(d))return;const c=Math.max(0,Number(x.calories)||0),dt=new Date(d);if(dayKeyOf(d)===today)ex+=c;if(ws&&dt>=ws.weekStart&&dt<ws.weekEnd)exWeek+=c});
return{meals,ex,exWeek}}
function renderToday(){
const t=todayTotals(),plan=cleanNum(($("mealDailyCalTargetValue")||{}).textContent);
const u=$("k2fMealsUsed"),pl=$("k2fMealsPlan");
if(u)u.textContent=Math.round(t.meals).toLocaleString();
if(pl)pl.textContent=Number.isFinite(plan)&&plan>0?" / "+Math.round(plan).toLocaleString()+" Cal":" Cal";
const exOn=safe(()=>state.exerciseTracking)!==false;const ex=$("k2fToday")&&q(".k2f-mini-ex",$("k2fToday"));if(ex)ex.hidden=!exOn;
const tt=$("k2fExToday"),w=$("k2fExWeek");
if(tt)tt.textContent=Math.round(t.ex).toLocaleString();

}
/* ---------- Exercise page: headline value like Meals ---------- */
function renderExerciseHead(){const page=$("exercisePage");if(!page)return;const tracking=safe(()=>state.exerciseTracking)!==false;
let card=$("k2fExHead");
if(!card){const row=q(":scope>.subpage-title-row",page);if(!row)return;card=document.createElement("div");card.id="k2fExHead";card.className="card k2f-ex-head";
card.innerHTML='<div class="k2f-ex-head-top"><div><div class="k2f-ex-label">Weight Loss This Week</div><div class="k2f-ex-big"><b id="k2fExHeadWeek">—</b><span>lbs.</span></div><div class="k2f-ex-sub">This week</div></div><div class="k2f-ex-flame">'+svgIcon("flame")+'</div></div><div class="k2f-ex-stats"><div><span class="k2f-ex-stat-ic">'+svgIcon("calendar")+'</span><span><small>Today</small><b id="k2fExHeadToday">—</b></span></div><div><span class="k2f-ex-stat-ic">'+pngIcon("exercise")+'</span><span><small>Activities</small><b id="k2fExHeadCount">—</b></span></div><div><span class="k2f-ex-stat-ic">'+svgIcon("chart")+'</span><span><small>Minutes</small><b id="k2fExHeadMin">—</b></span></div></div>';
row.parentNode.insertBefore(card,row.nextSibling)}
card.hidden=!tracking;if(!tracking)return;
const tt=todayTotals(),e={week:tt.exWeek,today:tt.ex};
const set=(id,v)=>{const el=$(id);if(el&&el.textContent!==v)el.textContent=v};
window.__k2ExWeekCal=Number.isFinite(e.week)?e.week:0;{const v=(Number.isFinite(e.week)?e.week:0)/3500;let s=v.toFixed(2);if(s.charAt(0)==="0")s=s.slice(1);set("k2fExHeadWeek",v>=.005?"\u2212"+s:"0")}
set("k2fExHeadToday",(Number.isFinite(e.today)?Math.round(e.today).toLocaleString():"0")+" Cal");
/* count + minutes for the same plan week the daily cells show */
const now=new Date();let mon=null,end=null;const ws=safe(()=>window.Key2Core.currentWeekWindow(typeof key2TrackingStartDate==="function"?key2TrackingStartDate():(state.profile&&state.profile.startDate)||state.planStart,now));if(ws&&ws.weekStart){mon=ws.weekStart;end=ws.weekEnd}else{mon=new Date(now);mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));end=new Date(mon);end.setDate(mon.getDate()+7)}
const list=(safe(()=>Array.isArray(state.exercises)?state.exercises:[])||[]).filter(x=>{if(!x||x.logged===false)return false;const d=new Date(x.date);return d>=mon&&d<end});
const mins=list.reduce((a,x)=>a+(Number(x.minutes)||0),0);
set("k2fExHeadCount",String(list.length));set("k2fExHeadMin",Math.round(mins)+" min");
}

/* ---------- Progress: weight trend graph from weigh-ins ---------- */
let range="3m";try{const r=sessionStorage.getItem("k2FreshProgressRange");if(r==="1m"||r==="3m"||r==="all")range=r}catch(_e){}
/* Chart uses the app's own weight TREND (the smoothed value Key2 calculates as of each weigh-in day),
   not raw scale readings, so the line doesn't jump up and down. */
let wiCache={sig:"",val:[],at:0};
function weighIns(){/* recompute only when weigh-ins change (or once a minute), never on every refresh tick */
const hist=safe(()=>state.weightHistory)||[];const sig=hist.length+"|"+hist.map(r=>(r&&(r.timestamp||r.date))+":"+(r&&r.weight)).join(",")+"|"+(safe(()=>localStorage.getItem("key2TrendSeriesV2"))||"").length;
if(sig===wiCache.sig&&Date.now()-wiCache.at<60000)return wiCache.val;
const daily=safe(()=>typeof key2EarliestDailyWeighIns==="function"?key2EarliestDailyWeighIns():[])||[];const out=[];
for(let i=0;i<daily.length;i++){const m=safe(()=>key2WeightTrendModel(daily.slice(0,i+1)));const c=num(m&&m.current);if(m&&m.established===true&&Number.isFinite(c)&&c>0){const t=new Date(daily[i].d).getTime();if(Number.isFinite(t))out.push({t,w:c})}}
out.sort((a,b)=>a.t-b.t);wiCache={sig,val:out,at:Date.now()};return out}
function startInfo(){const p=safe(()=>state.profile)||{};const t=new Date(safe(()=>typeof key2TrackingStartDate==="function"?key2TrackingStartDate():null)||p.startDate||safe(()=>state.planStart)||NaN).getTime();return{t,w:num(p.startWeight),goal:num(p.goalWeight)}}
function ensureChart(){const page=$("progressPage");if(!page)return null;let card=$("k2fWeightChart");if(card)return card;
const after=q(":scope>.weight-summary-card",page)||q(":scope>.subpage-title-row",page);if(!after)return null;
card=document.createElement("div");card.id="k2fWeightChart";card.className="card k2f-chart-card";
card.innerHTML='<div class="k2f-chart-head"><div><h3>Weight Trend</h3><div class="k2f-chart-legend"><span class="k2f-lg k2f-lg-p"><i></i>Plan</span><span class="k2f-lg k2f-lg-w"><i></i>Trend</span></div></div><div class="k2f-chart-change" id="k2fChartChange"></div></div>'
+'<div class="k2f-period-row"><span class="k2f-period-range" id="k2fPeriodRange"></span><button type="button" class="k2f-period-more" id="k2fPeriodMore" aria-expanded="false" aria-label="Earlier six-month periods">•••</button></div>'
+'<div class="k2f-chart-box" id="k2fChartBox"></div><div class="k2f-chart-tip hidden" id="k2fChartTip"></div><div class="k2f-period-list hidden" id="k2fPeriodList"></div>';
after.parentNode.insertBefore(card,after.nextSibling);
q("#k2fPeriodMore",card).addEventListener("click",e=>{e.preventDefault();const l=$("k2fPeriodList"),b=$("k2fPeriodMore");if(!l)return;l.classList.toggle("hidden");b.setAttribute("aria-expanded",l.classList.contains("hidden")?"false":"true");chartKey="";renderChart()});
return card}
let chartKey="";
/* Six-month periods counted from the tracking start date. The chart shows the current period; ••• opens the earlier
   periods, newest on top. Within a period, Trend and Plan cover the same span: first to latest established Trend point. */
const PDAY=864e5;
function addMonthsT(t,n){const d=new Date(t);const day=d.getDate();d.setHours(0,0,0,0);d.setDate(1);d.setMonth(d.getMonth()+n);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return d.getTime()}
function sixMonthPeriods(all,st){if(!all.length)return[];let anchor=Number.isFinite(st.t)?Math.min(st.t,all[0].t):all[0].t;{const d=new Date(anchor);d.setHours(0,0,0,0);anchor=d.getTime()}
const out=[],lastT=all[all.length-1].t;for(let k=0;k<200;k++){const a=addMonthsT(anchor,6*k),b=addMonthsT(anchor,6*(k+1));if(a>lastT)break;out.push({k,a,b,pts:all.filter(p=>p.t>=a&&p.t<b)})}return out}
function fmtDay(t,yr){return new Date(t).toLocaleDateString("en-US",yr?{month:"short",day:"numeric",year:"numeric"}:{month:"short",day:"numeric"})}
function periodLabel(p){return fmtDay(p.a,true)+" – "+fmtDay(p.b-PDAY,true)}
function planAtFn(st,planW){return t=>{const v=safe(()=>typeof key2ProgressPlanWeightAt==="function"?key2ProgressPlanWeightAt(new Date(t)):null);if(Number.isFinite(Number(v)))return Number(v);return Number.isFinite(planW)&&Number.isFinite(st.t)&&Number.isFinite(st.w)?st.w-planW*Math.max(0,(t-st.t)/(7*PDAY)):NaN}}
function chartSvg(pts,t0,t1,planAt,st,width,height,withHits){if(t1-t0<PDAY)t0=t1-PDAY;
const planPts=[];if(Number.isFinite(st.t)){const a=Math.max(t0,st.t);if(a<=t1){for(let t=a;t<t1;t+=PDAY){const w=planAt(t);if(Number.isFinite(w))planPts.push({t,w})}const w=planAt(t1);if(Number.isFinite(w))planPts.push({t:t1,w})}}
const ys=pts.map(p=>p.w).concat(planPts.map(p=>p.w)).filter(Number.isFinite);if(!ys.length)ys.push(pts.length?pts[0].w:0);
let lo=Math.min.apply(null,ys),hi=Math.max.apply(null,ys);const pad=Math.max(1.5,(hi-lo)*.18);lo=Math.floor(lo-pad);hi=Math.ceil(hi+pad);
const stepY=(()=>{const span=hi-lo;for(const s of[1,2,2.5,5,10,20,25,50])if(span/s<=5)return s;return 50})();lo=Math.floor(lo/stepY)*stepY;hi=Math.ceil(hi/stepY)*stepY;
const L=38,R=10,T=10,B=24,W=width-L-R,H=height-T-B;
const X=t=>L+(t-t0)/(t1-t0)*W,Y=w=>T+(hi-w)/(hi-lo)*H;
let s='<svg class="k2f-chart" viewBox="0 0 '+width+" "+height+'" width="100%" height="'+height+'" role="img" aria-label="Weight trend chart">';
for(let v=lo;v<=hi+1e-9;v+=stepY){const y=Y(v).toFixed(1);s+='<line class="k2f-grid" x1="'+L+'" x2="'+(width-R)+'" y1="'+y+'" y2="'+y+'"/><text class="k2f-axis" x="'+(L-7)+'" y="'+y+'" text-anchor="end" dominant-baseline="central">'+(Number.isInteger(v)?v:v.toFixed(1))+"</text>"}
const ticks=4;for(let i=0;i<=ticks;i++){const t=t0+(t1-t0)*i/ticks;s+='<text class="k2f-axis" x="'+X(t).toFixed(1)+'" y="'+(height-6)+'" text-anchor="'+(i===0?"start":i===ticks?"end":"middle")+'">'+fmtDay(t,false)+"</text>"}
if(planPts.length>1){s+='<path class="k2f-plan-line" d="'+planPts.map((p,i)=>(i?"L":"M")+X(p.t).toFixed(1)+" "+Y(p.w).toFixed(1)).join(" ")+'"/>'}
if(pts.length){s+='<path class="k2f-line" d="'+pts.map((p,i)=>(i?"L":"M")+X(p.t).toFixed(1)+" "+Y(p.w).toFixed(1)).join(" ")+'"/>';
if(pts.length===1)s+='<circle class="k2f-one" cx="'+X(pts[0].t).toFixed(1)+'" cy="'+Y(pts[0].w).toFixed(1)+'" r="3.5"/>';
if(withHits)pts.forEach(p=>{s+='<circle class="k2f-hit" data-t="'+p.t+'" data-w="'+p.w+'" cx="'+X(p.t).toFixed(1)+'" cy="'+Y(p.w).toFixed(1)+'" r="14"/>'})}
else s+='<text class="k2f-axis" x="'+(L+W/2)+'" y="'+(T+H/2)+'" text-anchor="middle">No trend in this period yet</text>';
return{svg:s+"</svg>",pe:planPts.length?planPts[planPts.length-1]:null}}
function renderChart(){const card=ensureChart();if(!card)return;const box=$("k2fChartBox");if(!box)return;
const all=weighIns(),st=startInfo(),planW=planWeeklySigned(),list=$("k2fPeriodList"),open=!!(list&&!list.classList.contains("hidden"));
const width=Math.max(280,Math.round(box.clientWidth||340)),height=190;
const key=[open,width,all.length,all.length?all[all.length-1].t+":"+all[all.length-1].w:"",st.t,st.w,planW].join("|");if(key===chartKey)return;chartKey=key;
const planAt=planAtFn(st,planW),chg=$("k2fChartChange"),rangeEl=$("k2fPeriodRange");
if(!all.length){box.innerHTML='<div class="k2f-chart-empty">Your trend line appears once Key2 has enough weigh-ins to set your trend.</div>';if(chg)chg.innerHTML="";if(rangeEl)rangeEl.textContent="";if(list)list.innerHTML="";return}
const first=Number.isFinite(st.w)?st.w:all[0].w,lastW=all[all.length-1].w,delta=lastW-first;
if(chg){let d=null;try{d=window.key2WeightLossCumulativeTotals&&window.key2WeightLossCumulativeTotals()}catch(_e){}if(d){const show=(label,item,cls)=>'<span class="k2-cumulative-stat '+cls+'"><small>'+label+'</small><b>'+(item&&item.text!=='—'?item.text.replace('−','↓ ').replace(/^\+/,'↑ '):'—')+'</b></span>';chg.innerHTML=show('Plan',d.plan,'k2-cumulative-plan')+show('Trend',d.trend,'k2-cumulative-trend')}else chg.innerHTML='<b class="'+(delta<=0?"k2f-good":"k2f-up")+'">'+(delta<=0?"↓ ":"↑ ")+Math.abs(delta).toFixed(1)+' lb</b><small>since start</small>';}
const periods=sixMonthPeriods(all,st),cur=periods[periods.length-1];
if(rangeEl)rangeEl.textContent=periodLabel(cur);
const pts=cur.pts.length?cur.pts:[all[all.length-1]],t0=pts[0].t,t1=pts[pts.length-1].t;
const r=chartSvg(pts,t0,t1,planAt,st,width,height,true);box.innerHTML=r.svg;
{const te=pts[pts.length-1],pe=r.pe,lw=document.querySelector('#k2fWeightChart .k2f-lg-w'),lp=document.querySelector('#k2fWeightChart .k2f-lg-p');if(lw){const k2td=window.key2TrendDisplay?window.key2TrendDisplay():{show:true};lw.innerHTML=k2td.show?'<i></i>Trend <b class="k2f-lg-val">'+te.w.toFixed(1)+'</b>':'<i></i>Trend'}if(lp)lp.innerHTML='<i></i>Plan'+(pe?' <b class="k2f-lg-val">'+pe.w.toFixed(1)+'</b>':'');}
const tip=$("k2fChartTip");
box.onclick=e=>{const h=e.target.closest(".k2f-hit");if(!h||!tip){tip&&tip.classList.add("hidden");return}const t=+h.dataset.t,w=+h.dataset.w,pv=planAt(t);tip.innerHTML="<b>Trend "+w.toFixed(1)+" lb</b> · "+fmtDay(t,true)+(Number.isFinite(pv)?"<small>Plan "+pv.toFixed(1)+" lb</small>":"");const br=box.getBoundingClientRect(),hr=h.getBoundingClientRect();tip.style.left=Math.max(6,Math.min(br.width-170,hr.left-br.left-70))+"px";tip.style.top=(hr.top-br.top-46+box.offsetTop)+"px";tip.classList.remove("hidden")};
/* earlier six-month periods, newest on top */
if(list){if(!open){list.innerHTML="";return}
const older=periods.slice(0,-1).filter(p=>p.pts.length).reverse();
if(!older.length){list.innerHTML='<div class="k2f-period-empty">This is your first six-month period. When the next one starts on '+fmtDay(cur.b,true)+', this period moves down here and the new one shows on top.</div>';return}
const mw=Math.max(260,width-8);list.innerHTML=older.map(p=>{const a=p.pts[0],z=p.pts[p.pts.length-1],d=z.w-a.w,rr=chartSvg(p.pts,a.t,z.t,planAt,st,mw,150,false);
return'<div class="k2f-period-card"><div class="k2f-period-card-head"><b>'+periodLabel(p)+'</b><span class="'+(d<=0?"k2f-good":"k2f-up")+'">'+(d<=0?"↓ ":"↑ ")+Math.abs(d).toFixed(1)+' lb</span></div><div class="k2f-period-card-legend">Trend '+a.w.toFixed(1)+' → '+z.w.toFixed(1)+(rr.pe?' · Plan '+rr.pe.w.toFixed(1):'')+'</div>'+rr.svg+'</div>'}).join("")}}


/* ---------- Light header (logo slot reserved; live text so it stays crisp) ---------- */
function ensureHeader(){const brand=q(".topbar.key2-ui-header>.brand");if(!brand||$("k2fHdr"))return;
const d=document.createElement("div");d.id="k2fHdr";d.className="k2f-hdr";d.setAttribute("aria-hidden","true");
d.innerHTML='<svg class="k2f-hdr-scene" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="k2fSunGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fffdf3" stop-opacity="1"/><stop offset="55%" stop-color="#fff6dc" stop-opacity=".85"/><stop offset="100%" stop-color="#fff6dc" stop-opacity="0"/></radialGradient></defs><g class="k2f-hdr-sun"><circle cx="365" cy="22" r="28" fill="url(#k2fSunGlow)"/><circle cx="365" cy="22" r="12" fill="#fffaf0"/></g><path d="M0 74 C48 57 88 63 133 72 S224 55 280 65 S355 49 400 58 L400 110 L0 110Z" fill="#dce9fa"/><path d="M0 90 C63 73 116 83 176 89 S289 73 400 82 L400 110 L0 110Z" fill="#cfdef5"/><g class="k2f-hdr-foliage" fill="#9ebde7" opacity=".62"><path d="M0 110V77c7 5 13 12 16 20-1-11 3-21 9-29 4 10 5 20 2 30 6-9 14-15 23-18-1 10-6 19-14 25 8-4 17-5 25-2-7 5-14 7-23 7H0Z"/><path d="M400 110V76c-7 5-13 12-16 20 1-11-3-21-9-29-4 10-5 20-2 30-6-9-14-15-23-18 1 10 6 19 14 25-8-4-17-5-25-2 7 5 14 8 23 8h38Z"/></g><g class="k2f-hdr-foliage k2f-hdr-foliage-soft" fill="#bdd2ee" opacity=".55"><ellipse cx="15" cy="89" rx="4" ry="13" transform="rotate(-35 15 89)"/><ellipse cx="27" cy="84" rx="4" ry="13" transform="rotate(22 27 84)"/><ellipse cx="385" cy="90" rx="4" ry="13" transform="rotate(35 385 90)"/><ellipse cx="373" cy="84" rx="4" ry="13" transform="rotate(-22 373 84)"/></g></svg>'
+'<img class="k2f-hdr-moon" src="'+BASE+'key2-header-moon.png?v='+VER+'" alt="" draggable="false">'+'<div class="k2f-hdr-left"><div class="k2f-hdr-logo" id="k2fHdrLogo"><span class="k2f-hdr-logo-box"><img src="'+BASE+'key2-header-logo-k2c.png?v='+VER+'" alt="" draggable="false"><span class="k2f-hdr-amar-word" id="k2fHdrAmarWord">AMAR</span></span></div><div class="k2f-hdr-system">Weight and Vitality Management System</div></div>'
+'<div class="k2f-hdr-rule"></div>'
+'<div class="k2f-hdr-amar"><span><b>A</b>wareness</span><span><b>M</b>indfulness</span><span><b>A</b>ction</span><span><b>R</b>esults</span></div>'
;
brand.appendChild(d);document.documentElement.classList.add("k2-fresh-header")}
/* keep the existing AMAR tap target on the heart, and mirror the AMAR / Arabic word */
function syncHeaderAmar(){const w=$("k2fHdrAmarWord"),brand=q(".topbar.key2-ui-header>.brand"),hit=brand&&q(".key2-heart-amar-hit",brand);if(!w||!brand)return;
const ar=window.__key2HeaderArabic===true,txt=ar?"قمر":"AMAR";if(w.textContent!==txt){w.textContent=txt;w.classList.toggle("is-arabic",ar)}
if(!hit)return;const r=w.getBoundingClientRect();if(!r.width)return;
/* place the tap area exactly over the AMAR word, even when the header is zoomed on wide screens (Fold open) */
const set=(k,v)=>{if(hit.style.getPropertyValue(k)!==v)hit.style.setProperty(k,v,"important")};
set("position","absolute");set("right","auto");set("bottom","auto");set("transform","none");
const tw=r.width+20,th=r.height+16,tl=r.left-10,tt=r.top-8;
for(let n=0;n<3;n++){const a=hit.getBoundingClientRect(),sc=(hit.offsetWidth&&a.width)?a.width/hit.offsetWidth:1,cl=parseFloat(hit.style.left)||0,ct=parseFloat(hit.style.top)||0;
if(Math.abs(a.left-tl)<1&&Math.abs(a.top-tt)<1&&Math.abs(a.width-tw)<1)break;
set("width",(tw/sc).toFixed(1)+"px");set("height",(th/sc).toFixed(1)+"px");set("left",(cl+(tl-a.left)/sc).toFixed(1)+"px");set("top",(ct+(tt-a.top)/sc).toFixed(1)+"px")}}

/* ---------- Tiles line up with the header's left/right edges ---------- */
function alignTiles(){const h=q(".topbar.key2-ui-header");const pg=q("section.page.active");if(!h||!pg)return;const hr=h.getBoundingClientRect(),pr=pg.getBoundingClientRect();if(!hr.width||!pr.width)return;
const l=Math.max(0,Math.round(hr.left-pr.left)),r=Math.max(0,Math.round(pr.right-hr.right));const root=document.documentElement;
if(root.style.getPropertyValue("--k2f-edge-l")!==l+"px"){root.style.setProperty("--k2f-edge-l",l+"px");root.style.setProperty("--k2f-edge-r",r+"px")}}
/* ---------- Wording: "Daily Plan 2,325 Cal" and one consistent "Cal" ---------- */
function fixWording(){const rows=$("mealWeightEquivalentRows");if(rows){const sp=q(":scope>span",rows);if(sp){const tn=Array.from(sp.childNodes).find(n=>n.nodeType===3&&/Daily Plan Calories/.test(n.textContent));if(tn)tn.textContent=tn.textContent.replace("Daily Plan Calories","Daily Plan");const v=$("mealDailyCalTargetValue");if(v&&!(v.nextSibling&&v.nextSibling.classList&&v.nextSibling.classList.contains("k2f-cal"))){const c=document.createElement("span");c.className="k2f-cal";c.textContent=" Cal";v.parentNode.insertBefore(c,v.nextSibling)}}}
qa(".history-day-balance-value").forEach(e=>{const t=e.textContent;if(/ cal\.$/.test(t))e.textContent=t.replace(/ cal\.$/," Cal")});
/* Meal entry pill: while the app recalculates it briefly shows "… · ~423 Cal"; keep the last % so the pill width (and the description's line wrap) doesn't jump */
qa("#mealsPage .meal-entry-calories-button").forEach(b=>{const t=b.textContent,m=/^(.+?) · (.+)$/.exec(t);if(!m)return;const row=b.closest(".meal-entry-row"),nm=row&&q(".meal-entry-name",row),key=(nm?nm.textContent:"")+"|"+m[2];
if(m[1]==="…"||m[1]==="…%"){const keep=pctHold.get(key);if(keep&&b.textContent!==keep+" · "+m[2])b.textContent=keep+" · "+m[2]}else{pctHold.set(key,m[1])}})}
const pctHold=new Map();
/* ---------- Seven-day strip (This Week): reads the day status the app already calculates ---------- */
function renderStrip(){const gauge=q("#homePage .weekGauge");if(!gauge)return;let strip=$("k2fWeekStrip");
if(!strip){strip=document.createElement("div");strip.id="k2fWeekStrip";strip.className="k2f-strip";strip.setAttribute("role","list");strip.setAttribute("aria-label","This week, day by day");gauge.parentNode.insertBefore(strip,gauge.nextSibling);
strip.addEventListener("click",e=>{if(e.target.closest("[data-k2f-more]")){e.preventDefault();tableOpen=!tableOpen;try{sessionStorage.setItem("k2FreshWeekTable",tableOpen?"1":"0")}catch(_e){}strip.dataset.sig="";safe(renderStrip);safe(showTable);return}const t=e.target.closest("[data-k2f-day]");if(!t)return;e.preventDefault();openDay=openDay===t.dataset.k2fDay?"":t.dataset.k2fDay;strip.dataset.sig="";safe(renderStrip)})}
{const today=$("k2fToday"),anchor=today||gauge;if(strip.previousElementSibling!==anchor)anchor.parentNode.insertBefore(strip,anchor.nextSibling)}
strip.hidden=period!=="week";if(period!=="week")return;
const rows=qa("#homePage .weekRecoveryDay[data-day-key]");if(!rows.length){strip.hidden=true;return}
const sig=openDay+(tableOpen?"T":"t")+"#"+rows.map(r=>r.dataset.dayKey+r.className+((q(".weekRecoveryLabel",r)||{}).className||"")+(q(".weekRecoveryLossRows",r)||{}).textContent).join("|");if(strip.dataset.sig===sig)return;strip.dataset.sig=sig;
strip.innerHTML=rows.map(r=>{const lab=q(".weekRecoveryLabel",r),lc=lab?lab.className:"",rc=r.className;
let st="none",word="No entries";
if(/fasting/i.test(rc))st="fast",word="Fasting";
else if(/noEntries/.test(rc)&&!/future/.test(rc))st="none",word="No entries";
else if(/k2StatusOver/.test(lc))st="over",word="Over";
else if(/k2StatusUnder/.test(lc))st="under",word="Under";
else if(/k2StatusOnTrack/.test(lc)&&!/noEntries/.test(rc))st="on",word="On track";
else if(/future/.test(rc))st="future",word="Upcoming";
const d=new Date(r.dataset.dayKey+"T12:00:00"),name=d.toLocaleDateString("en-US",{weekday:"short"});
return '<button type="button" role="listitem" class="k2f-day k2f-day-'+st+(/\btoday\b/.test(rc)?" k2f-day-today":"")+(openDay===r.dataset.dayKey?" k2f-day-open":"")+'" data-k2f-day="'+r.dataset.dayKey+'" data-k2f-word="'+word+'" aria-expanded="'+(openDay===r.dataset.dayKey)+'" aria-label="'+name+': '+word+'"><span>'+name.slice(0,2)+'</span></button>'}).join("")+dayDetail(rows)+'<button type="button" class="k2f-strip-more" data-k2f-more="1" aria-expanded="'+tableOpen+'" aria-label="'+(tableOpen?"Hide":"Show")+' the full week table">•••</button>'}
/* Tapped day: that day's numbers from the table, plus the app's own one-line summary */
let openDay="",tableOpen=true;
function dayDetail(rows){if(!openDay)return"";const r=rows.find(x=>x.dataset.dayKey===openDay);if(!r)return"";
const v=c=>{const e=q(".weekRecoveryLossRows ."+c,r);const t=e?e.textContent.trim():"";return t&&t!=="-"?t:"—"};
const d=new Date(openDay+"T12:00:00"),name=d.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"});
const word=(q('[data-k2f-day="'+openDay+'"]')||{dataset:{}}).dataset.k2fWord||"";
const note=String(r.getAttribute("title")||"").trim();
return '<div class="k2f-daydetail" role="region" aria-label="'+name+'"><div class="k2f-dd-head"><b>'+name+'</b><span>'+word+'</span></div><div class="k2f-dd-grid"><div><small>Plan</small><b>'+v("weekRecoveryPwlValue")+'</b></div><div><small>Exercise</small><b>'+v("weekRecoveryExerciseValue")+'</b></div><div><small>Above/Below</small><b>'+v("weekRecoveryAdjustmentValue")+'</b></div><div><small>Net</small><b>'+v("weekRecoveryTotalValue")+'</b></div></div>'+(note?'<div class="k2f-dd-note">'+note.replace(/[<>&]/g,"")+'</div>':"")+'</div>'}

/* ---------- Generic compass park scenes: fixed location, weather/time driven only ---------- */
const K2_CLEAR_PEOPLE_VARIANTS=["people-a","people-b","people-c"];
const K2_SCENE_ROTATE_MS=4*60*60*1000;
function sceneRegion(){return"park"}
function k2SceneWeatherKind(){const w=window.__k2Wx||{},k=String(w.kind||"").toLowerCase();if(w.snow||/snow|blizzard|sleet|ice/.test(k))return"snow";if(w.precip||w.storm||w.lightning||/rain|drizzle|shower|storm/.test(k))return"rain";return"clear"}
/* Nice daytime weather: people can appear on the path. */
function niceOut(){const w=window.__k2Wx,d=window.__k2SkyDaylight;if(safe(realSunAlt)<1.5)return false;if(typeof d==="number"&&d<.5)return false;{const op=id=>parseFloat((document.getElementById(id)||{getAttribute:()=>"0"}).getAttribute("opacity"))||0;if(op("k2Spotlights")>.02||op("k2SunsetHaze")>.3)return false}if(w&&(w.precip||w.storm||w.lightning||w.snow||w.fog||w.kind==="overcast"))return false;return true}
function k2ScenePeopleVariant(){const slot=Math.floor(Date.now()/K2_SCENE_ROTATE_MS);return K2_CLEAR_PEOPLE_VARIANTS[Math.abs(slot)%K2_CLEAR_PEOPLE_VARIANTS.length]}
function k2Latch(name,raw,holdMs){const L=(window.__k2Latch=window.__k2Latch||{}),now=Date.now();let x=L[name];if(!x){L[name]={v:raw,cand:raw,since:now};return raw}if(raw===x.v){x.cand=raw;x.since=now;return x.v}if(raw!==x.cand){x.cand=raw;x.since=now;return x.v}if(now-x.since>=holdMs){x.v=raw}return x.v}
function sceneVariantRaw(){const kind=k2SceneWeatherKind();if(kind==="rain")return"rain-empty";if(kind==="snow")return"snow-empty";return"clear-people-a"}
function sceneVariant(){const raw=sceneVariantRaw();/* weather changes (rain/snow) switch right away; the people/empty choice must hold 45 s so it can never flicker */if(!/^clear-/.test(raw)){const L=(window.__k2Latch=window.__k2Latch||{});L.scene={v:raw,cand:raw,since:Date.now()};return raw}return k2Latch("scene",raw,45000)}
function sceneFile(kind,isMask){const k=kind==="rain"||kind==="snow"?kind:"clear";if(isMask)return BASE+"scenes/mask-park-"+k+".png?v="+VER;return BASE+"scenes/amar-default-park-"+kind+".jpg?v="+VER}
function currentMaskFile(){return sceneFile(k2SceneWeatherKind(),1)}
function currentSceneFile(){return sceneFile(sceneVariant(),0)}
function isSceneCandidate(h){return /key2-home-amar-default(?:-(?:rain|snow))?\.jpg|\/scenes\/amar-default-park-[a-z-]+\.jpg/.test(String(h||""))}
function isMaskCandidate(h){return /key2-home-sky-mask(?:-(?:rain|snow))?\.png|\/scenes\/mask-park-(?:clear|rain|snow)\.png/.test(String(h||""))}
let sceneKeyNow="";
function k2LockScene(im){if(im.__k2SceneLock)return;im.__k2SceneLock=1;const sa=im.setAttribute,sn=im.setAttributeNS;const fix=v=>{const s=String(v||"");if(/\/scenes\//.test(s))return s;if(isMaskCandidate(s))return currentMaskFile();if(isSceneCandidate(s))return currentSceneFile();return s};im.setAttribute=function(a,v){if(a==="href"||a==="xlink:href"){v=fix(v);if(a==="xlink:href")return;if(this.getAttribute("href")===v)return}return sa.call(this,a,v)};im.setAttributeNS=function(ns,a,v){if(/href$/.test(String(a))&&(isSceneCandidate(v)||isMaskCandidate(v)))return;return sn.call(this,ns,a,v)}}
function applyScenes(){const svg=q("#homePage .weekGauge>svg.gaugeSvg");if(!svg)return;const key=sceneVariant()+"|"+k2SceneWeatherKind();
if(key!==sceneKeyNow)sceneKeyNow=key;{const ph=document.getElementById("homeMonthlyFieldImage"),mk=document.getElementById("k2SkyMaskImg");if(ph&&mk){const par=/\/scenes\//.test(ph.getAttribute("href")||"")?(ph.getAttribute("preserveAspectRatio")||"xMidYMin slice"):"none";if(mk.getAttribute("preserveAspectRatio")!==par)mk.setAttribute("preserveAspectRatio",par)}}
qa("image",svg).forEach(im=>{if(im.id==="k2fNightImg")return;const h=im.getAttribute("href")||im.getAttribute("xlink:href")||"";let n="";if(isMaskCandidate(h))n=currentMaskFile();else if(isSceneCandidate(h))n=currentSceneFile();if(n)k2LockScene(im);if(n&&h!==n){if(!im.getAttribute("data-k2f-orig"))im.setAttribute("data-k2f-orig",h);im.setAttribute("href",n);try{im.removeAttributeNS("http://www.w3.org/1999/xlink","href")}catch(_e){}}});
if(!svg.__k2fSceneObs){svg.__k2fSceneObs=new MutationObserver(ms=>{for(const m of ms){if(m.type==="attributes"&&/href/.test(m.attributeName)){applyScenes();return}if(m.type==="childList"){applyScenes();return}}});svg.__k2fSceneObs.observe(svg,{subtree:true,childList:true,attributes:true,attributeFilter:["href","xlink:href"]})}}
window.key2SceneRegion=sceneRegion;

/* ---------- Expired sign-in: if the server rejects this device's saved sign-in (401/403 on the session check),
   stop the silent retries and ask the user to sign in again instead of showing "Unauthorized". ---------- */
(function(){let prompted=false;const base=window.fetch;if(!base||base.__k2fAuthWrap)return;
const log=window.__k2fApiLog=window.__k2fApiLog||[];const note=(input,init,status)=>{try{const url=String(input&&input.url||input||"");if(!/\/api\//.test(url))return;let op="";try{const b=init&&typeof init.body==="string"?init.body:"";const m=/"(?:op|operation|name)"\s*:\s*"([^"]{1,40})"/.exec(b);if(m)op=m[1]}catch(_e){}log.push({t:Date.now(),path:url.replace(/^https?:\/\/[^/]+/,"").split("?")[0],op,status});if(log.length>60)log.splice(0,log.length-60)}catch(_e){}};
const wrapped=async function(input,init){let res;try{res=await base.apply(this,arguments)}catch(err){note(input,init,"network-error");throw err}note(input,init,res.status);try{const url=String(input&&input.url||input||"");
if(!prompted&&/\/api\/session(\?|$)/.test(url)&&(res.status===401||res.status===403)&&!window.KEY2_GUEST){let why="";try{res.clone().json().then(d=>{why=String(d&&d.error||"")}).catch(()=>{})}catch(_e){}
setTimeout(()=>{try{window.__k2SessionRejected&&window.__k2SessionRejected(res.status,why)}catch(_e){}},300)}}catch(_e){}return res};
wrapped.__k2fAuthWrap=true;window.fetch=wrapped})();
/* ---------- Driver ---------- */
function active(id){const p=$(id);return!!(p&&p.classList.contains("active"))}
function nightSky(){let dl=window.__k2SkyDaylight;if(typeof dl!=="number"){const h=new Date().getHours();dl=h>=6&&h<19?1:0}document.documentElement.classList.toggle("k2f-night",dl<.5)}
/* ---------- Real dusk: the app's sky darkens later than it really gets dark, so add darkness by the sun's actual height at the user's ZIP ---------- */
function sunAlt(ms,lat,lon){const r=Math.PI/180,d=ms/864e5+2440587.5-2451545,g=(357.529+.98560028*d)*r,q=280.459+.98564736*d,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=(23.439-36e-8*d)*r;
const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),dec=Math.asin(Math.sin(e)*Math.sin(L)),gmst=((18.697374558+24.06570982441908*d)%24+24)%24,ha=(gmst*15+lon)*r-ra;
return Math.asin(Math.sin(lat*r)*Math.sin(dec)+Math.cos(lat*r)*Math.cos(dec)*Math.cos(ha))/r}
function realSunAlt(){if(typeof window.__k2fSunAltOverride==="number")return window.__k2fSunAltOverride;const c=safe(()=>typeof window.key2SkyLocationCoords==="function"?window.key2SkyLocationCoords():null);let lat=Number(c&&c[0]),lon=Number(c&&c[1]);if(!Number.isFinite(lat)||!Number.isFinite(lon)){const z=safe(()=>typeof window.key2SkyZipLocation==="function"?window.key2SkyZipLocation():null);lat=Number(z&&z.lat);lon=Number(z&&(z.lon??z.lng))}if(!Number.isFinite(lat)||!Number.isFinite(lon)){lat=39.53;lon=-119.81}return sunAlt(Date.now(),lat,lon)}
window.__k2fRealSunAlt=realSunAlt;
function duskTarget(alt){/* 0 while the sun is up; deepens through civil and nautical twilight */if(alt>=1)return 0;if(alt>=-4)return(1-alt)/5*.46;if(alt>=-9)return .46+(-4-alt)/5*.32;return .78}
/* ---------- Night walkway lighting for the regional scenes: the walkway (and the plants along it) stays softly lit after dark ---------- */
function pathGlow(){const sp=document.getElementById("k2Spotlights"),img=document.getElementById("homeMonthlyFieldImage");if(!sp||!img||!img.ownerSVGElement)return;
/* the app lays its rain / snow version over the base picture; light whichever one is showing */
let src=img;["k2WxSnowGround","k2WxRainGround"].some(id=>{const e=document.getElementById(id);if(e&&e.getAttribute("href")&&parseFloat(getComputedStyle(e).opacity)>.5&&getComputedStyle(e).display!=="none"){src=e;return true}return false});
const m=/\/scenes\/amar-default-park-([a-z-]+)\.jpg/.exec(src.getAttribute("href")||"");let g=document.getElementById("k2fPathGlow");
if(!m){if(g)g.style.display="none";{const dk=document.getElementById("k2fDusk");if(dk)dk.style.display="none";const nt=document.getElementById("k2fNightImg");if(nt)nt.style.display="none";const gr=document.getElementById("k2SkyGround");if(gr&&gr.style.opacity)gr.style.removeProperty("opacity")}if(sp.style.display==="none")sp.style.removeProperty("display");return}const glowKind=(/^(clear|rain|snow)/.exec(m[1])||[])[1]||"clear"
const svg=img.ownerSVGElement,box={};["x","y","width","height"].forEach(k=>box[k]=img.getAttribute(k)||"0");const par=img.getAttribute("preserveAspectRatio")||"xMidYMin slice";
if(!g||!g.isConnected){let defs=svg.querySelector("defs");if(!defs){defs=document.createElementNS(NS,"defs");svg.insertBefore(defs,svg.firstChild)}
let mk2=document.getElementById("k2fPathMask");if(!mk2){mk2=document.createElementNS(NS,"mask");mk2.id="k2fPathMask";mk2.setAttribute("maskUnits","userSpaceOnUse");const mi=document.createElementNS(NS,"image");mi.id="k2fPathMaskImg";mk2.appendChild(mi);defs.appendChild(mk2)}
g=document.createElementNS(NS,"g");g.id="k2fPathGlow";g.setAttribute("opacity","0");g.style.pointerEvents="none";
const lit=document.createElementNS(NS,"image");lit.id="k2fPathLit";lit.setAttribute("mask","url(#k2fPathMask)");lit.style.filter="brightness(1.42) sepia(.34) saturate(1.25)";g.appendChild(lit);
const warm=document.createElementNS(NS,"rect");warm.id="k2fPathWarm";warm.setAttribute("fill","#ffbf66");warm.setAttribute("opacity",".3");warm.setAttribute("mask","url(#k2fPathMask)");warm.style.mixBlendMode="screen";g.appendChild(warm);
sp.parentNode.insertBefore(g,sp.nextSibling);
if(!sp.__k2fGlowObs){sp.__k2fGlowObs=new MutationObserver(()=>safe(pathGlow));sp.__k2fGlowObs.observe(sp,{attributes:true,attributeFilter:["opacity"]})}}
const mk2=document.getElementById("k2fPathMask"),mi=document.getElementById("k2fPathMaskImg"),lit=document.getElementById("k2fPathLit"),warm=document.getElementById("k2fPathWarm");
const set=(el,k,v)=>{if(el&&el.getAttribute(k)!==v)el.setAttribute(k,v)};
["x","y","width","height"].forEach(k=>{set(mk2,k,box[k]);set(mi,k,box[k]);set(lit,k,box[k]);set(warm,k,box[k])});set(mi,"preserveAspectRatio",par);set(lit,"preserveAspectRatio",par);
set(mi,"href",BASE+"scenes/glow-park-"+glowKind+".png?v="+VER);set(lit,"href",src.getAttribute("href"));
const alt=realSunAlt(),dt=duskTarget(alt),tint=parseFloat((document.getElementById("k2SkyTint")||{getAttribute:()=>"0"}).getAttribute("opacity"))||0;
let dk=document.getElementById("k2fDusk");if(!dk){dk=document.createElementNS(NS,"rect");dk.id="k2fDusk";dk.setAttribute("fill","#30458c");dk.style.mixBlendMode="multiply";dk.style.pointerEvents="none";g.parentNode.insertBefore(dk,g)}["x","y","width","height"].forEach(k=>set(dk,k,box[k]));
/* a moonlit blue night rather than a gray one: tinted (multiply) so colors and contrast survive; the app's flat ground shadow is softened on these scenes */
set(dk,"opacity",Math.max(0,Math.min(.42,dt*.6-tint*.3)).toFixed(3));dk.style.display="";{const gr=document.getElementById("k2SkyGround");if(gr){const a=parseFloat(gr.getAttribute("opacity"))||0,v=(a*.35).toFixed(3);if(gr.style.opacity!==v)gr.style.opacity=v}}{/* the park pictures already have a sunset sky; keep the app's flat sunset wash light so it doesn't paint over it */const hz=document.getElementById("k2SunsetHaze");if(hz){const a=parseFloat(hz.getAttribute("opacity"))||0,v=(a*.3).toFixed(3);if(hz.style.opacity!==v)hz.style.opacity=v}}
const op=Math.max(0,Math.min(1,Math.max(parseFloat(sp.getAttribute("opacity"))||0,alt<1?Math.min(1,(1-alt)/5):0)));set(g,"opacity","0");g.style.display="none";
/* Night photo for the park (dry / wet / snow): fades in from sunset and is fully on once it's dark */
{let nt=document.getElementById("k2fNightImg");if(!nt){nt=document.createElementNS(NS,"image");nt.id="k2fNightImg";nt.style.pointerEvents="none";g.parentNode.insertBefore(nt,g.nextSibling)}
const kind=glowKind;if(kind){["x","y","width","height"].forEach(k=>set(nt,k,box[k]));set(nt,"preserveAspectRatio",par);set(nt,"href",BASE+"scenes/night-park-"+kind+".jpg?v="+VER);
/* night photo only once it is truly dark: gone by the time dawn color shows (sun ~3° below the horizon), full at ~9° below *//* No blending: the night photo is either fully on or fully off, so the day picture (and its people) never shows through as a ghost. Morning: the day picture returns as dawn breaks (sun 4 deg below the horizon, about 20 min before sunrise); the dusk shade dims it until sunrise. Evening: night comes on when the sun is 6 deg below the horizon. The swap itself is a quick one-second cross-fade. */const morning=new Date().getHours()<12,nk=k2Latch("night",(morning?alt<-4:alt<-6)?1:0,45000);nt.removeAttribute("opacity");nt.style.display="";if(!nt.__k2nInit){nt.__k2nInit=1;nt.style.transition="none";nt.style.opacity=String(nk);void nt.getBoundingClientRect();requestAnimationFrame(()=>{nt.style.transition="opacity 1s ease"})}else if(nt.style.opacity!==String(nk))nt.style.opacity=String(nk)}else nt.style.display="none"}
/* the app's lamp-post cones were drawn for its original picture; on the regional scenes the walkway glow replaces them */
if(sp.style.display!=="none")sp.style.setProperty("display","none")}
/* ---------- Exercise bar scale: keep the "0" in place and don't show the labels until they've settled ---------- */
function exZero(){const pg=document.getElementById("exercisePage");if(!pg||!pg.classList.contains("active"))return;const scale=q("#exercisePage .exerciseLossBarScale"),hub=$("k2ExerciseUpdateHub");if(!scale||!hub)return;
const sr=scale.getBoundingClientRect(),hr=hub.getBoundingClientRect();if(!(sr.width>0&&hr.width>0))return;const x=Math.round(hr.right-sr.left+4);if(x<8||x>120)return;const v=x+"px";if(pg.style.getPropertyValue("--k2f-ex-zero")!==v)pg.style.setProperty("--k2f-ex-zero",v)}
let exSettle=0;function exEnter(){const pg=$("exercisePage");if(!pg)return;pg.classList.remove("k2f-ex-ready");cancelAnimationFrame(exSettle);const t0=performance.now();let last="",same=0;
const f=()=>{const sc=q("#exercisePage .exerciseLossBarScale");if(!sc)return;safe(exZero);const sig=Array.from(sc.children).map(e=>Math.round(e.getBoundingClientRect().left)).join(",")+"|"+Math.round((($("k2ExerciseUpdateHub")||{getBoundingClientRect:()=>({right:0})}).getBoundingClientRect().right));
same=sig===last?same+1:0;last=sig;const el=performance.now()-t0;if((el>160&&same>=6)||el>1200){pg.classList.add("k2f-ex-ready");return}exSettle=requestAnimationFrame(f)};exSettle=requestAnimationFrame(f)}
function tick(){safe(exZero);safe(nightSky);safe(applyScenes);safe(pathGlow);safe(fixWording);safe(alignTiles);safe(()=>ringStates());safe(ensureHeader);safe(syncHeaderAmar);safe(decorateRows);if(active("homePage"))safe(renderHome);else if(!$("k2fPeriod"))safe(ensureHomeUi);if(active("exercisePage"))safe(renderExerciseHead);if(active("progressPage"))safe(renderChart)}
/* Light pass on DOM changes; the full value refresh runs on page change, on toggle and on a slow interval. */
let prevPage="";
/* The app writes the hub ring inline (and pulses it); recolor only the outer ring, keep its pulse/glow */
function hubRing(hub,color){if(!hub)return;const cur=hub.style.getPropertyValue("box-shadow")||"";
if(color){if(hub.__k2fRing===color&&cur===hub.__k2fWant)return;if(hub.__k2fRing===undefined||cur!==hub.__k2fWant)hub.__k2fOrig=cur;const want="0 0 0 2px "+color+",inset 0 0 0 1px rgba(255,255,255,.18)";hub.__k2fSetting=true;hub.style.setProperty("box-shadow",want,"important");hub.__k2fSetting=false;hub.__k2fRing=color;hub.__k2fWant=hub.style.getPropertyValue("box-shadow")}
else if(hub.__k2fRing!==undefined){hub.__k2fSetting=true;if(cur===hub.__k2fWant){if(hub.__k2fOrig)hub.style.setProperty("box-shadow",hub.__k2fOrig,"important");else hub.style.removeProperty("box-shadow")}hub.__k2fSetting=false;hub.__k2fRing=undefined}
if(!hub.__k2fObs){hub.__k2fObs=new MutationObserver(()=>{if(!hub.__k2fSetting)safe(ringStates)});hub.__k2fObs.observe(hub,{attributes:true,attributeFilter:["style","class"]})}}
/* Ring color: green (Meals) / white (Exercise) only when NOTHING is logged. When the app is signalling an update
   to apply (its red pulsing ring), or anything is logged, the app's own ring is left alone. */
function ringStates(){const t=safe(todayTotals)||{meals:0,exWeek:0};const busy=h=>!!h&&/\b(has-update|is-updating|is-pending)\b/.test(h.className);
const used=Math.max(cleanNum(($("mealConsumedLegendValue")||{}).textContent)||0,t.meals||0);const mh=$("k2MealsUpdateHub");const mt=q("#mealsPage .mealDailyProjectionTrack");if(mt)mt.classList.toggle("k2f-none-used",!(used>0));hubRing(mh,used>0||busy(mh)?"":"#ffffff");
const e=exerciseCells(),ew=Math.max(e.week||0,t.exWeek||0),eh=$("k2ExerciseUpdateHub");const et=q("#exercisePage .exerciseLossBarTrack");if(et)et.classList.toggle("k2f-none-used",!(ew>0));hubRing(eh,ew>0||busy(eh)?"":"#ffffff")}
function lightTick(){safe(applyScenes);safe(pathGlow);safe(fixWording);safe(alignTiles);safe(ringStates);safe(ensureHeader);safe(syncHeaderAmar);safe(decorateRows);const cur=["homePage","exercisePage","progressPage","mealsPage","morePage","settingsPage"].find(active)||"";if(cur!==prevPage){if(prevPage==="exercisePage"){const ep=$("exercisePage");if(ep)ep.classList.remove("k2f-ex-ready")}prevPage=cur;if(cur==="exercisePage")safe(exEnter);tick();return}if(cur==="exercisePage")safe(renderExerciseHead);if(cur==="homePage")safe(renderToday)}
let queued=false;function soon(){if(queued)return;queued=true;setTimeout(()=>{queued=false;lightTick()},120)}
function boot(){document.documentElement.classList.add("k2-fresh");tick();
try{new MutationObserver(muts=>{safe(fixWording);for(const m of muts){const t=m.target;if(t&&t.closest&&t.closest("#k2fArcs,#k2fPills,#k2fToday,#k2fPeriod,#k2fWeightChart,#k2fExHead"))continue;soon();return}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]})}catch(_e){}
setInterval(()=>{if(!document.hidden)tick()},2000);window.addEventListener("resize",()=>{chartKey="";soon()})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
window.key2FreshRefresh=()=>{last="";chartKey="";tick()};
})();

/* ---------- Read-only diagnostics (open with #k2diag in the address, or tap the "Weight and Vitality Management System" line 5 times) ---------- */
(function(){const VER=(document.getElementById("k2-fresh-js")||{}).src||"";
function storeInfo(){let total=0,rows=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k)||"";total+=k.length+v.length;rows.push([k,v.length])}}catch(e){return{err:String(e)}}rows.sort((a,b)=>b[1]-a[1]);
let test="ok";try{const big="x".repeat(250000);localStorage.setItem("__k2fQuotaTest",big);localStorage.removeItem("__k2fQuotaTest")}catch(e){test="FAILED: "+(e&&e.name||e)}try{localStorage.removeItem("__k2fQuotaTest")}catch(_e){}
return{totalKB:Math.round(total*2/1024),keys:rows.length,largest:rows.slice(0,10).map(r=>r[0]+" "+Math.round(r[1]*2/1024)+"KB"),writeTest250KB:test}}
function mealsInfo(){const out={};try{const day=key2LocalDayKey(new Date);const mem=(state.meals||[]).filter(m=>key2LocalDayKey(m&&(m.date||m.loggedAt||m.createdAt)||Date.now())===day);out.memoryToday=mem.map(m=>({id:m.id||"NO-ID",at:m.date||m.loggedAt||"",cal:Math.round(Number(mealTotalCalories(m))||0),name:String(m.mealName||m.name||"").slice(0,30)}));
const st=JSON.parse(localStorage.getItem("key2State")||"null");const sm=((st&&st.meals)||[]).filter(m=>key2LocalDayKey(m&&(m.date||m.loggedAt||m.createdAt)||Date.now())===day);out.savedToday=sm.map(m=>({id:m.id||"NO-ID",cal:Math.round(Number(mealTotalCalories(m))||0)}));out.savedUpdatedAt=st&&st.updatedAt;
const ack=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^key2Reveal1039:.*:meal$/.test(k)&&k.indexOf(day)>=0)ack.push({key:k,value:String(localStorage.getItem(k)).slice(0,600)})}out.activityAck=ack;
try{out.pendingEvents=(window.key2GetPagePendingActivityEvents?window.key2GetPagePendingActivityEvents("meal"):[]).map(e=>JSON.stringify(e).slice(0,200))}catch(e){out.pendingEvents="err "+e}
try{out.busy=!!(window.key2PageActivityBusy&&window.key2PageActivityBusy("meal"))}catch(_e){}const h=document.getElementById("k2MealsUpdateHub");out.hubClass=h?h.className:"(not on page)"}catch(e){out.err=String(e)}return out}
function apiInfo(){const log=window.__k2fApiLog||[],now=Date.now();const last=log.slice(-25).map(r=>Math.round((now-r.t)/1000)+"s ago  "+r.status+"  "+r.path+(r.op?" ["+r.op+"]":""));const counts={};log.forEach(r=>{const k=String(r.status);counts[k]=(counts[k]||0)+1});return{callsLogged:log.length,byStatus:counts,last}}
function report(){return JSON.stringify({cycle:(window.__k2fCycleInfo?window.__k2fCycleInfo():null),build:VER.replace(/^.*\/releases\//,"").split("/")[0],when:new Date().toString(),device:navigator.userAgent,online:navigator.onLine,storage:storeInfo(),meals:mealsInfo(),api:apiInfo()},null,1)}
function open(){let d=document.getElementById("k2fDiag");if(d)d.remove();d=document.createElement("div");d.id="k2fDiag";d.setAttribute("role","dialog");d.style.cssText="position:fixed;inset:12px;z-index:2147483000;background:#fff;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.3);display:flex;flex-direction:column;font:12px/1.35 ui-monospace,Menlo,monospace;color:#1d2b45";
const txt=report();d.innerHTML='<div style="display:flex;gap:8px;align-items:center;padding:10px 12px;border-bottom:1px solid #e3e9f3;font:700 14px system-ui,sans-serif">Key2 diagnostics<span style="flex:1"></span><button type="button" data-a="copy" style="padding:7px 12px;border-radius:10px;border:1px solid #c9d8f0;background:#eef4fd;color:#2f5d9e;font:700 13px system-ui">Copy</button><button type="button" data-a="close" style="padding:7px 12px;border-radius:10px;border:1px solid #ddd;background:#fff;font:700 13px system-ui">Close</button></div><pre style="margin:0;padding:10px 12px;overflow:auto;white-space:pre-wrap;word-break:break-word;flex:1"></pre>';
d.querySelector("pre").textContent=txt;d.addEventListener("click",e=>{const a=e.target&&e.target.dataset&&e.target.dataset.a;if(a==="close")d.remove();if(a==="copy"){const done=()=>{e.target.textContent="Copied"};try{navigator.clipboard.writeText(txt).then(done,()=>{const r=document.createRange();r.selectNodeContents(d.querySelector("pre"));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);document.execCommand("copy");done()})}catch(_e){}}});document.body.appendChild(d)}
window.key2Diagnostics=open;
if(/k2diag/.test(location.hash))setTimeout(open,4000);window.addEventListener("hashchange",()=>{if(/k2diag/.test(location.hash))open()});
let taps=[];document.addEventListener("click",e=>{const r=document.querySelector(".k2f-hdr-system");if(!r)return;const b=r.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top-6||e.clientY>b.bottom+6)return;const now=Date.now();taps=taps.filter(t=>now-t<2500);taps.push(now);if(taps.length>=5){taps=[];open()}},true);
})();

/* ---------- Cycle-closing weigh-in popup: only in the last 2 days (and the short grace after), at most once a day ---------- */
(function(){function wrap(){const f=window.key2MaybeShowCycleWeighInPopup;if(typeof f!=="function"||f.__k2f)return typeof f==="function";
const w=function(context,nowValue){try{if(!context)return;const d=Number(context.daysRemaining);if(d>2)return;const k="k2fCyclePopupDay|"+(context.key||"")+"|"+new Date().toDateString();if(localStorage.getItem(k))return;const r=f.apply(this,arguments);const pop=document.getElementById("key2CycleWeighInPopup");if(pop&&!pop.classList.contains("hidden"))localStorage.setItem(k,"1");return r}catch(_e){return f.apply(this,arguments)}};
w.__k2f=true;window.key2MaybeShowCycleWeighInPopup=w;return true}
if(!wrap()){let n=0;const iv=setInterval(()=>{if(wrap()||++n>40)clearInterval(iv)},250)}
window.__k2fCycleInfo=function(){try{const c=key2CycleClosingReminderContext(new Date);const ps=key2TrackingStartDate();return{planStart:ps&&ps.toDateString(),cycleStart:c&&c.start.toDateString(),cycleFinalDay:c&&c.finalDay.toDateString(),daysRemaining:c?c.daysRemaining:"not in closing window"}}catch(e){return{err:String(e)}}}})();

/* ---------- Steady numbers while Key2 recalculates (Meals, Home) ----------
   When a value has to be fetched again from the Key2 engine (cache expired, trend refreshed, sign-in renewed),
   the screen used to blank it to "…" / "calculating" until the answer came back, so it looked like it kept
   recalculating. Now the last confirmed result for the exact same inputs stays on screen until the new one arrives.
   Nothing is computed here; it only re-shows the previous server answer for identical inputs, same day. */
(function(){const HOLD_KEY="k2fEngineHoldV1",day=()=>new Date().toDateString();let store={};try{const s=JSON.parse(localStorage.getItem(HOLD_KEY)||"null");if(s&&s.day===day())store=s.v||{}}catch(_e){}
let saveT=0;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{const keys=Object.keys(store);if(keys.length>120)keys.slice(0,keys.length-120).forEach(k=>delete store[k]);localStorage.setItem(HOLD_KEY,JSON.stringify({day:day(),v:store}))}catch(_e){}},400)};
const keyOf=(name,args)=>{try{return name+"|"+day()+"|"+JSON.stringify(args&&args.length?args[0]||{}:{})}catch(_e){return""}};
function wrap(name,good){const f=window[name];if(typeof f!=="function"||f.__k2fHold)return typeof f==="function";
const w=function(){const r=f.apply(this,arguments);try{const k=keyOf(name,arguments);if(!k)return r;if(good(r)){store[k]=r;save()}else if(r&&r.pending===true&&store[k])return Object.assign({},store[k],{k2fHeld:true})}catch(_e){}return r};
w.__k2fHold=true;w.__orig=f;window[name]=w;return true}
const pmGood=r=>!!(r&&r.pending!==true&&r.engineMismatch!==true&&r.authoritative===true);
const projGood=r=>!!(r&&typeof r==="object"&&r.pending===false);
function go(){const a=wrap("key2PlanMetrics",pmGood),b=wrap("key2PrivateWeeklyProjection",projGood);return a&&b}
if(!go()){let n=0;const iv=setInterval(()=>{if(go()||++n>40)clearInterval(iv)},250)}})();

/* 1300P banner header: the banner draws its own frame, so drop the app's frame shadow around the header */
(function(){function strip(){const t=document.querySelector("header.topbar.key2-ui-header");if(!t)return;if(t.style.getPropertyValue("box-shadow")!=="none")t.style.setProperty("box-shadow","none","important");if(t.style.getPropertyValue("border")!=="0px")t.style.setProperty("border","0","important")}
strip();setInterval(strip,1500);document.addEventListener("DOMContentLoaded",strip)})();
/* Meals bar: Plan Target label centered on the divider, divider raised 3px above the bar; value sizes enforced */
(function(){function run(){const pg=document.getElementById("mealsPage");if(!pg)return;
const imp=["k2MealsImpactFinal","k2MealsImpactValue"].map(id=>document.getElementById(id));imp.forEach(e=>{if(e&&e.style.getPropertyValue("font-size")!=="14px")e.style.setProperty("font-size","14px","important")});
const cap=document.getElementById("k2MealsPlanCap");if(cap){if(cap.style.getPropertyValue("font-size")!=="0px")cap.style.setProperty("font-size","0px","important");if(cap.style.getPropertyValue("color")!=="transparent")cap.style.setProperty("color","transparent","important")}
const shell=pg.querySelector(".mealDailyProjectionMeterShell"),track=shell&&shell.querySelector(".mealDailyProjectionTrack");if(!shell||!track)return;
let lab=document.getElementById("k2fPlanTargetLab");
const show=cap&&cap.offsetWidth>0&&getComputedStyle(cap).display!=="none";
if(!lab){if(!show)return;lab=document.createElement("div");lab.id="k2fPlanTargetLab";lab.setAttribute("aria-hidden","true");lab.innerHTML="<span>Target</span><i></i>";shell.appendChild(lab)}
if(lab.parentNode!==shell)shell.appendChild(lab);{const sp=lab.querySelector("span");const v=cap?String(cap.textContent||"").replace(/\s+/g," ").trim():"";const t=v?"Target "+v:"Target";if(sp&&sp.textContent!==t)sp.textContent=t}
if(!show){lab.style.display="none";return}lab.style.display="";
const sr=shell.getBoundingClientRect(),cr=cap.getBoundingClientRect(),tr=track.getBoundingClientRect();const z=(sr.width/(shell.offsetWidth||sr.width))||1;
const bl=parseFloat(getComputedStyle(cap).borderLeftWidth)||0;
const x=(cr.left-sr.left)/z+bl/2,y=(cr.top-sr.top)/z;
const L=x.toFixed(1)+"px",T=y.toFixed(1)+"px";if(lab.style.left!==L)lab.style.left=L;if(lab.style.top!==T)lab.style.top=T;

const ref=document.querySelector("#k2MealsProjectionLabel span");if(ref){const c=getComputedStyle(ref);const sp=lab.querySelector("span");if(sp&&sp.style.color!==c.color){sp.style.color=c.color;sp.style.fontFamily=c.fontFamily;sp.style.fontWeight=c.fontWeight}}}
setInterval(run,700);window.addEventListener("resize",()=>setTimeout(run,60));document.addEventListener("click",()=>setTimeout(run,120),true);run()})();
/* Today's Projection bracket: right end inset from the bar's right end by the same amount as its left end */
(function(){function run(){const lab=document.getElementById("k2MealsProjectionLabel"),track=document.querySelector("#mealsPage .mealDailyProjectionTrack");if(!lab||!track||!lab.offsetWidth)return;
const lr=lab.getBoundingClientRect(),tr=track.getBoundingClientRect();const z=(lr.width/(lab.offsetWidth||lr.width))||1;
const gap=lr.left-tr.left;if(gap<0)return;const targetRight=tr.right-gap;const r=-(targetRight-lr.right)/z;const v=(Math.abs(r)<.5?0:r).toFixed(1)+"px";
if(lab.style.getPropertyValue("--k2fBrR")!==v)lab.style.setProperty("--k2fBrR",v)}
setInterval(run,700);window.addEventListener("resize",()=>setTimeout(run,60));document.addEventListener("click",()=>setTimeout(run,140),true);run()})();
/* Keep "Current Projection" clear of the Plan Target label on narrow screens (base nudge 8px left) */
(function(){function run(){const a=document.querySelector("#k2MealsProjectionLabel>span"),b=document.querySelector("#k2fPlanTargetLab>span");if(!a||!b||!a.offsetWidth||!b.offsetWidth)return;
const z=(a.getBoundingClientRect().width/(a.offsetWidth||1))||1;const cur=parseFloat(a.dataset.k2fExtra||"0")||0;
const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();const baseRight=ar.right+cur*z;const need=Math.max(0,Math.ceil((baseRight+8*z-br.left)/z));
if(need!==cur){a.dataset.k2fExtra=String(need);a.style.setProperty("translate",(-16-need)+"px 0","important")}}
setInterval(run,700);window.addEventListener("resize",()=>setTimeout(run,120));run()})();

/* Key2 Compass arc: light blue band (outer tick lane, main lane, inner rim) */
(function(){var NS="http://www.w3.org/2000/svg",STOPS='<stop offset="0.8636" stop-color="#bec5cf"/><stop offset="0.8698" stop-color="#b2bac5"/><stop offset="0.8761" stop-color="#afbece"/><stop offset="0.8786" stop-color="#cfe5fc"/><stop offset="0.8910" stop-color="#cfe5fc"/><stop offset="0.8935" stop-color="#c3defb"/><stop offset="0.8973" stop-color="#a9cefa"/><stop offset="0.9440" stop-color="#a9cefa"/><stop offset="0.9484" stop-color="#c4e3fc"/><stop offset="0.9546" stop-color="#d6ecfb"/><stop offset="0.9571" stop-color="#e6f5fd"/><stop offset="0.9633" stop-color="#e0f1fa"/><stop offset="0.9758" stop-color="#cbe7fc"/><stop offset="0.9845" stop-color="#b0d9f9"/><stop offset="0.9882" stop-color="#a8cff4"/>';
function grad(defs,id,cy){if(document.getElementById(id))return;defs.insertAdjacentHTML("beforeend",'<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1.08" gradientTransform="translate(160 '+cy+') scale(163.34 151.34)">'+STOPS+'</radialGradient>')}
function run(){var svg=document.querySelector("#homePage .weekGauge>svg.gaugeSvg");if(!svg)return;var defs=svg.querySelector("defs");if(!defs){defs=document.createElementNS(NS,"defs");svg.insertBefore(defs,svg.firstChild)}grad(defs,"k2ArcBlueLocal",151);grad(defs,"k2ArcBlueRoot",169)}
function go(){try{run()}catch(_e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();setInterval(function(){if(!document.hidden)go()},1500)})();
