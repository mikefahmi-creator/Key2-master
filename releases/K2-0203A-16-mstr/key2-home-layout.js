/* Key2 Home layout (also: Above/Below arrows and colors, table width fix):
   - Today capsule reads "Today's Calories · Used 0 · Remaining 2,175" (no repeated "Cal")
   - Daily Plan and Projection table: Exercise column hidden (its values are still calculated, just not shown);
     columns now Plan Target · Projected · Above/Below */
(function(){
"use strict";
if(window.__k2HomeLayout)return;window.__k2HomeLayout=true;
var H="html body #homePage#homePage ";
var css=''
+H+'.weekRecoveryTableHeader{grid-template-columns:64px repeat(3,minmax(0,1fr))!important}'
+H+'.weekRecoveryTableHeader .k2-daily-header-exercise{display:none!important}'
+H+'.weekRecoveryTableHeader .k2-daily-header-target-plan{grid-column:2!important}'
+H+'.weekRecoveryTableHeader .k2-daily-header-net{grid-column:3!important}'
+H+'.weekRecoveryTableHeader .k2-daily-header-overunder{grid-column:4!important}'
+H+'.weekRecoveryLossRows{grid-template-columns:repeat(3,minmax(0,1fr))!important}'
+H+'.weekRecoveryLossRows .weekRecoveryExerciseValue{display:none!important}'
+H+'.weekRecoveryLossRows .weekRecoveryPwlValue{grid-column:1!important}'
+H+'.weekRecoveryLossRows .weekRecoveryTotalValue{grid-column:2!important}'
+H+'.weekRecoveryLossRows .weekRecoveryAdjustmentValue{grid-column:3!important}'
+H+'.k2-week-total-values{grid-template-columns:repeat(3,minmax(0,1fr))!important}'
+H+'.k2-week-total-values .k2-week-total-exercise{display:none!important}'
+H+'.k2-week-total-values .k2-week-total-target{grid-column:1!important;grid-row:1!important}'
+H+'.k2-week-total-values .k2-week-total-net{grid-column:2!important;grid-row:1!important}'
+H+'.k2-week-total-values .k2-week-total-abovebelow{grid-column:3!important;grid-row:1!important}'
/* table: the list's single column can no longer be widened by its own rows (that let the rows settle wider, skewed right) */
+H+'#weekRecoveryBars{grid-template-columns:minmax(0,1fr)!important}'
+H+'#weekRecoveryBars>*{min-width:0!important}'
/* Above/Below: the app's own above (green) / below (red) result gets an arrow after the value; above = green up arrow, green value; below = red down arrow, red value */
+H+'.weekRecoveryLossRows .weekRecoveryAdjustmentValue.k2-value-negative::after,'+H+'.k2-week-total-values .k2-week-total-abovebelow.loss::after{content:none}'
+H+'.weekRecoveryLossRows .weekRecoveryAdjustmentValue.k2-value-positive::after,'+H+'.k2-week-total-values .k2-week-total-abovebelow.gain::after{content:none}'
+H+'.k2-week-total-values .k2-week-total-abovebelow.loss{color:#16803c!important}'
+H+'.k2-week-total-values .k2-week-total-abovebelow.gain{color:#dc2626!important}'
/* column title: "Above" in green, "Below" in red, close to the slash */
+H+'.k2-daily-header-overunder .k2-daily-header-primary.k2-daily-header-primary{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;line-height:15px!important;white-space:nowrap!important;gap:1px!important;height:32px!important;padding:0!important;margin:0!important}'+H+'.k2-daily-header-overunder .k2-daily-header-primary .k2ab-above.k2ab-above,'+H+'.k2-daily-header-overunder .k2-daily-header-primary .k2ab-below.k2ab-below{display:inline-flex!important;align-items:center!important;gap:3px!important;white-space:nowrap!important;line-height:15px!important;height:15px!important;width:auto!important;padding:0!important;margin:0!important;font-size:14px!important}'+H+'.k2-daily-header-overunder .k2-daily-header-primary .k2ab-tri.k2ab-tri{display:inline!important;width:auto!important;height:auto!important;font-size:9px!important;vertical-align:0!important;margin:0!important;line-height:1!important;padding:0!important}'+H+'.k2-daily-header-overunder .k2-daily-header-primary .k2ab-slash.k2ab-slash{display:none!important}'
+H+'.k2-daily-header-overunder .k2ab-below{color:#dc2626!important;-webkit-text-fill-color:#dc2626!important}'
+H+'.k2-daily-header-overunder .k2ab-above{color:#16803c!important;-webkit-text-fill-color:#16803c!important}'
+H+'.k2-daily-header-overunder .k2-daily-header-primary{display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;gap:0!important;white-space:nowrap!important;letter-spacing:normal!important;word-spacing:normal!important}'
+H+'.k2-daily-header-overunder .k2-daily-header-primary>span{display:inline!important;line-height:22px!important;height:auto!important;width:auto!important;min-width:0!important;max-width:none!important;flex:none!important;padding:0!important}'
+H+'.k2-daily-header-overunder .k2-daily-header-primary{width:auto!important;max-width:none!important}'
+H+'.k2-daily-header-overunder .k2ab-slash{margin:0 4px!important;color:#64748b!important;-webkit-text-fill-color:#64748b!important}'
/* old silver-bordered buttons (anywhere in Key2): flat, label centered */
+'html body button.k2-silver-frame,html body button.k2-silver-frame-sm,html body [role="button"].k2-silver-frame,html body [role="button"].k2-silver-frame-sm,html body .status-toggle-button.k2-silver-frame,html body .status-toggle-button.k2-silver-frame-sm,html body .action-button.k2-silver-frame,html body .action-button.k2-silver-frame-sm,html body .option-button.k2-silver-frame,html body .option-button.k2-silver-frame-sm{border:1px solid #c3d7f3!important;background:var(--k2-silver-fill,#eaf0ff)!important;background-image:none!important;box-shadow:none!important}'
+'html body button.k2-silver-frame,html body button.k2-silver-frame-sm{display:inline-flex!important;align-items:center!important;justify-content:center!important;text-align:center!important}'
/* Settings › Data Backup: buttons sized to their labels so the label is centered and fits */
+'html body .key2-backup-action-row{display:flex!important;flex-wrap:wrap!important;gap:10px!important}'
+'html body .key2-backup-action-row>button{flex:1 1 auto!important;width:auto!important;min-width:0!important;padding-left:14px!important;padding-right:14px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;white-space:nowrap!important}'
/* flat capsules everywhere: the old silver 3D border and drop shadows are replaced by a thin flat outline */
+'html body .k2-silver-frame:not(.card):not(.weekGauge),html body .k2-silver-frame-sm:not(.card):not(.weekGauge){border:1px solid #d3e0f2!important;border-image:none!important;background:var(--k2-silver-fill,#fff)!important;background-image:none!important;box-shadow:none!important}'
+H+'.weekRecoveryDay,'+H+'.k2-week-total-row,'+H+'.weekRecoveryTableHeader,'+H+'#k2v212Cal .k2v212-pill{box-shadow:none!important;background-image:none!important;border-image:none!important;filter:none!important}'
+H+'.weekRecoveryDay:not(.today),'+H+'.k2-week-total-row,'+H+'#k2v212Cal .k2v212-pill{border:1px solid #d3e0f2!important}'
+H+'.weekRecoveryDay::before,'+H+'.weekRecoveryDay::after,'+H+'.k2-week-total-row::before,'+H+'.k2-week-total-row::after,'+H+'#k2v212Cal .k2v212-pill::before,'+H+'#k2v212Cal .k2v212-pill::after{box-shadow:none!important;background-image:none!important}'
/* Today's Calories: "Used 0" sits 5 px further left */
+'html body #homePage #k2v212Cal .k2v212-used{position:relative!important;left:-5px!important}';
var st=document.createElement("style");st.id="k2HomeLayoutCss";st.textContent=css;(document.head||document.documentElement).appendChild(st);
var $=function(id){return document.getElementById(id)};
function strip(el){if(!el)return;var t=el.textContent,n=t.replace(/\s*Cal\.?\s*$/i,"");if(n!==t)el.textContent=n}
function today(){var box=$("k2v212Cal");if(!box)return;
  var lab=box.querySelector(".k2v216-today");if(lab&&lab.textContent!=="Today's Calories")lab.textContent="Today's Calories";
  strip($("k2v212Used"));strip($("k2v212Rem"));
  if(!box.__k2hl){box.__k2hl=true;try{new MutationObserver(function(){strip($("k2v212Used"));strip($("k2v212Rem"));var l=box.querySelector(".k2v216-today");if(l&&l.textContent!=="Today's Calories")l.textContent="Today's Calories"}).observe(box,{subtree:true,childList:true,characterData:true})}catch(_e){}}}
function abTitle(){var c=document.querySelector("#homePage .k2-daily-header-overunder .k2-daily-header-primary");if(!c||c.querySelector(".k2ab-delta"))return;
  var t=String(c.textContent).replace(/\s/g,"");if(t!=="Above/Below"&&t!=="Ahead\u25B2/Behind\u25BC"&&t!=="Ahead/Behind")return;
  var pt=document.querySelector("#homePage .k2-daily-header-target-plan .k2-daily-header-primary")||document.querySelector("#homePage .k2-daily-header-target-plan"),cs=pt?getComputedStyle(pt):null;
  var st="font-style:normal!important;white-space:nowrap!important"+(cs?";color:"+cs.color+"!important;-webkit-text-fill-color:"+cs.color+"!important;font-size:"+cs.fontSize+"!important;font-weight:"+cs.fontWeight+"!important":";color:#3b6fd8!important");
  c.innerHTML='<em class="k2ab-delta" style="'+st+';display:inline-block!important;text-align:center!important;line-height:1.05!important">Calories<br>Remaining</em>'} /* K2-0540A-23-mstr (owner): column shows calories remaining for the day */ /* K2-0228P-18-mstr: column renamed from Delta */
/* K2 Nov 9 2026: a zero shows "0.00 lb" (no plus/minus) in the Daily Plan and Projection table */
function zeroText(root){if(!root)return;root.querySelectorAll(".weekRecoveryLossRows *,.k2-week-total-values *").forEach(function(el){if(el.children.length)return;var t=el.textContent;if(t.indexOf("\u00b1")>=0){var n=t.replace(/\u00b1\s*\.00/,"0.00").replace(/\u00b1/,"");if(n!==t)el.textContent=n}})}
function zeroWatch(){var hp=$("homePage");if(!hp)return;zeroText(hp);if(hp.__k2zero)return;hp.__k2zero=true;try{new MutationObserver(function(){zeroText(hp)}).observe(hp,{subtree:true,childList:true,characterData:true})}catch(_e){}}
function projTitle(){var c=document.querySelector("#homePage .k2-daily-header-net .k2-daily-header-primary");if(!c||c.querySelector(".k2pj"))return;if(String(c.textContent).trim()!=="Projected")return;c.innerHTML='<em class="k2pj" style="font-style:normal!important;font-size:12.8px!important;font-weight:850!important;color:#1d4ed8!important;-webkit-text-fill-color:#1d4ed8!important;white-space:nowrap!important">Projected</em>'} /* K2 Oct 26 2026: the Projected column title is emphasised */
function usedCenter(){var hp=document.getElementById("homePage");if(!hp||!hp.classList.contains("active"))return;var u=hp.querySelector(".k2v212-used"),h=document.getElementById("k2nd-face")||document.getElementById("k2nd-hub");if(!u||!h)return;if(u.style.getPropertyValue("transition")!=="none")u.style.setProperty("transition","none","important");
var hr=h.getBoundingClientRect(),ur=u.getBoundingClientRect();if(!(hr.width>0&&ur.width>0))return;var sc=(u.offsetWidth>0?ur.width/u.offsetWidth:1)||1,cur=parseFloat(String(getComputedStyle(u).translate||"0").split(" ")[0])||0;var base=ur.left-cur*sc,dx=Math.round(((hr.left+hr.width/2)-(base+ur.width/2))/sc*2)/2;
if(Math.abs(dx-cur)<0.5)return;u.style.setProperty("translate",dx+"px 0","important")} /* K2 Oct 26 2026: "Used" in Today's Calories is centred under the compass hub */
window.__k2HomeHdrTitles=function(){try{abTitle()}catch(_e){}try{projTitle()}catch(_e){}}; /* K2-0148P-22-mstr: also run the moment the table is redrawn (no old-header flash) */
setInterval(function(){today();try{zeroWatch()}catch(_e){}try{abTitle()}catch(_e){}try{projTitle()}catch(_e){}try{usedCenter()}catch(_e){}},700);[200,900,2000].forEach(function(t){setTimeout(today,t)});
})();
