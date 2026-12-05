/* Key2: while a meal is being analyzed, the "Analyzing meal" screen again offers to keep using Key2.
   Same message and same Back to Meals behavior as before the full-screen analysis page:
   the analysis keeps running, Meals shows "Analyzing… / Ready", and Key2 notifies when it's ready. */
(function(){
"use strict";
if(window.__k2AnalysisContinue)return;window.__k2AnalysisContinue=true;
var $=function(id){return document.getElementById(id)};
function page(){return $("key2MealAnalysisPage")}
function analyzing(){var p=page();return !!(p&&p.classList.contains("is-open")&&!p.classList.contains("is-ready"))}
function leave(e){if(e){e.preventDefault();e.stopImmediatePropagation()}
  /* what the earlier "Back to Meals" did: mark the person as away so the result waits as Ready on Meals */
  window.__k2HiddenAt=Date.now();try{window.resetFoodEntryToOriginalState&&window.resetFoodEntryToOriginalState()}catch(_e){}
  try{window.key2AnalysisPageClose&&window.key2AnalysisPageClose()}catch(_e){}
  try{var b=document.querySelector('#bottomNav button[data-page="mealsPage"]');if(b&&!$("mealsPage").classList.contains("active"))b.click()}catch(_e){}}
function equip(){var p=page();if(!p)return;var prog=p.querySelector(".k2-analysis-page-progress");if(!prog)return;
  if(!p.querySelector(".k2ac-note")){var box=document.createElement("div");box.className="k2ac-note";
    box.innerHTML='<p>This can take a moment. You can go back to Meals and keep using Key2 — we’ll let you know when your analysis is ready.</p><button type="button" class="k2ac-back">Back to Meals</button>';
    prog.appendChild(box);box.querySelector(".k2ac-back").addEventListener("click",leave)}
  var back=$("k2AnalysisBack");if(back&&!back.__k2ac){back.__k2ac=true;back.addEventListener("click",function(e){if(analyzing())leave(e)},true)}}
var css='#key2MealAnalysisPage .k2-analysis-page-progress{flex-wrap:wrap!important;align-content:center!important}'
+'#key2MealAnalysisPage .k2ac-note{flex:0 0 100%;max-width:440px;margin:22px auto 0;padding:0 18px;text-align:center;font:500 15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#3b4a66}'
+'#key2MealAnalysisPage .k2ac-note p{margin:0 0 16px}'
+'#key2MealAnalysisPage .k2ac-back{display:inline-block;width:auto!important;min-height:0!important;margin:0!important;padding:11px 26px!important;border:0!important;border-radius:999px!important;background:#2f5bea!important;color:#fff!important;font:800 15px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;box-shadow:none!important}'
+'#key2MealAnalysisPage.is-ready .k2ac-note{display:none!important}';
var st=document.createElement("style");st.id="k2AnalysisContinueCss";st.textContent=css;(document.head||document.documentElement).appendChild(st);
setInterval(equip,700);[200,900,2000].forEach(function(t){setTimeout(equip,t)});
})();
