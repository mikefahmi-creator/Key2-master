/* Key2 Home compass dial:
   - tick-and-number strip and solid blue strip of the dial band are now half and half (ticks and numbers enlarged to fill their half)
 */
(function(){
"use strict";
if(window.__k2CompassDial)return;window.__k2CompassDial=true;
var NS="http://www.w3.org/2000/svg";
/* dial ellipse (same as the band and the scale): center 160,169, radii 163.34 x 151.34; band colors are a radial gradient whose offsets x 1.08 = radius fraction */
var CX=160,CY=169,RX=163.34,RY=151.34;
var PLAN_COLOR="#1e3a5f";
/* band colors: solid blue now ends at .9335 (was .9440), the light tick strip starts right after it */
var STOPS=[[.8636,"#ffffff"],[.8698,"#ffffff"],[.8761,"#ffffff"],[.8786,"#cfe5fc"],[.8910,"#cfe5fc"],[.8935,"#c3defb"],[.8973,"#a9cefa"],[.9300,"#a9cefa"],[.9340,"#c4e3fc"],[.9450,"#d6ecfb"],[.9500,"#e6f5fd"],[.9633,"#e0f1fa"],[.9758,"#cbe7fc"],[.9845,"#b0d9f9"],[.9882,"#a8cff4"]];
var TICK_IN=.9395*1.08;       /* ticks now reach in to the edge of the solid blue */
var LANE=(.8973+.9300)/2*1.08, LANE_W=.0327*1.08*Math.min(RX,RY)*0.72;  /* Plan capsule: middle of the solid blue half */
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function band(){
  ["k2ArcBlueLocal","k2ArcBlueRoot"].forEach(function(id){var g=document.getElementById(id);if(!g||g.getAttribute("data-k2dial")==="1")return;
    var keepFirst=id==="k2ArcBlueRoot";var old=[].slice.call(g.querySelectorAll("stop"));var first=old.slice(0,3).map(function(s){return s.getAttribute("stop-color")});
    old.forEach(function(s){s.remove()});
    STOPS.forEach(function(st,i){var c=(keepFirst&&i<3)?first[i]:st[1];el("stop",{offset:st[0],"stop-color":c},g)});
    g.setAttribute("data-k2dial","1")})}
function norm(x,y){var dx=(x-CX)/RX,dy=(y-CY)/RY;return Math.sqrt(dx*dx+dy*dy)}
function ticks(){var g=document.getElementById("k2v176Ticks");if(!g)return;
  [].forEach.call(g.querySelectorAll("line"),function(l){
    var x2=+l.getAttribute("x2"),y2=+l.getAttribute("y2"),x1=+l.getAttribute("x1"),y1=+l.getAttribute("y1");
    if(l.getAttribute("data-k2dial")===l.getAttribute("x1")+","+l.getAttribute("y1"))return;
    /* outer end is the one farther out */
    var o=norm(x2,y2)>=norm(x1,y1)?[x2,y2]:[x1,y1],so=norm(o[0],o[1]);if(!(so>0))return;var k=TICK_IN/so;
    var ix=CX+(o[0]-CX)*k,iy=CY+(o[1]-CY)*k;
    if(o[0]===x2){l.setAttribute("x1",ix.toFixed(2));l.setAttribute("y1",iy.toFixed(2))}else{l.setAttribute("x2",ix.toFixed(2));l.setAttribute("y2",iy.toFixed(2))}
    l.setAttribute("data-k2dial",l.getAttribute("x1")+","+l.getAttribute("y1"))})}
var css='html body #homePage #k2v217Scale#k2v217Scale text{font-size:10.4px!important}'
/* the 0 at the top matches the other scale numbers */
+'html body #homePage .k2f-zero-text.k2f-zero-text,html body #homePage #k2fZero text{font-size:10.4px!important;font-weight:800!important;fill:rgb(29,58,148)!important}';
var st=document.createElement("style");st.id="k2CompassDialCss";st.textContent=css;(document.head||document.documentElement).appendChild(st);
/* scale: the app's own number labels give the angle of each whole value; between them, interpolate */
function scaleMap(){var g=document.getElementById("k2v217Scale");if(!g)return null;var pts=[[0,0]];
  [].forEach.call(g.querySelectorAll("text"),function(t){var v=parseFloat(String(t.textContent).replace(/−/g,"-"));var m=/translate\(\s*([-\d.]+)[ ,]+([-\d.]+)\)/.exec(t.getAttribute("transform")||"");if(!isFinite(v)||!m)return;
    var a=Math.atan2((+m[1]-CX)/RX,-(+m[2]-CY)/RY);pts.push([v,a])});
  if(pts.length<3)return null;pts.sort(function(a,b){return a[0]-b[0]});return pts}
function angleFor(v,pts){if(v<=pts[0][0])return pts[0][1];var n=pts.length;if(v>=pts[n-1][0])return pts[n-1][1];
  for(var i=0;i<n-1;i++){var a=pts[i],b=pts[i+1];if(v>=a[0]&&v<=b[0])return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])}return 0}
function planValue(){var src=document.getElementById("k2v221Proj"),t=src&&src.querySelector(".k2pt-pv");if(!t||t.style.display==="none")return null;
  var v=parseFloat(String(t.textContent||"").replace(/−/g,"-").replace(/[^\d.+-]/g,""));return isFinite(v)?v:null}
function homeSvg(){var im=document.getElementById("homeMonthlyFieldImage");return im&&im.ownerSVGElement}
function capsule(){var svg=homeSvg();if(!svg)return;var band0=svg.querySelector("#k2SilverCompassArcHighlightFull")||svg.querySelector("#k2SilverCompassArcFull");if(!band0)return;
  var p=document.getElementById("k2PlanCapsule");if(!p){p=el("path",{id:"k2PlanCapsule",fill:"none",stroke:PLAN_COLOR,"stroke-linecap":"round","aria-hidden":"true","pointer-events":"none"});}
  /* sits on the band, under the ticks, numbers and needle */
  var after=null;["gaugeArcAhead","gaugeArcBehind"].forEach(function(c){var e=svg.querySelector(".gaugeArcStroke."+c);if(e&&e.parentNode===svg&&(!after||(after.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)))after=e});
  after=after||band0;if(p.parentNode!==svg||p.previousSibling!==after)svg.insertBefore(p,after.nextSibling);
  var v=planValue(),pts=scaleMap();if(v===null||!pts||Math.abs(v)<1e-9){p.style.display="none";return}
  var a1=angleFor(v,pts),n=Math.max(2,Math.ceil(Math.abs(a1)/0.02)),d="";
  for(var i=0;i<=n;i++){var a=a1*i/n,x=CX+RX*LANE*Math.sin(a),y=CY-RY*LANE*Math.cos(a);d+=(i?"L":"M")+x.toFixed(2)+" "+y.toFixed(2)}
  if(p.getAttribute("d")!==d)p.setAttribute("d",d);p.setAttribute("stroke-width",LANE_W.toFixed(2));p.style.display=""}
/* the curved Plan capsule on the dial was removed (Oct 25 2026): the compass is for Projection only */
function noCapsule(){var p=document.getElementById("k2PlanCapsule");if(p)p.remove()}
/* scale numbers: each sits centered on its blue-gray major tick and is turned to that tick's own angle
   (they used fixed 24-degree steps, which drifted further off toward the ends of the dial).
   The ±4 at the dial's ends have no major tick: they turn straight sideways, matching the dial's end. */
function labels(){var g=document.getElementById("k2v217Scale"),tg=document.getElementById("k2v176Ticks");if(!g||!tg)return;
  var maj=[].map.call(tg.querySelectorAll("line.k2v176-maj"),function(l){var x1=+l.getAttribute("x1"),y1=+l.getAttribute("y1"),x2=+l.getAttribute("x2"),y2=+l.getAttribute("y2");
    var o=norm(x2,y2)>=norm(x1,y1)?{ox:x2,oy:y2,ix:x1,iy:y1}:{ox:x1,oy:y1,ix:x2,iy:y2};o.mx=(x1+x2)/2;o.my=(y1+y2)/2;return o});
  [].forEach.call(g.querySelectorAll("text"),function(t){var tf=t.getAttribute("transform")||"";if(t.getAttribute("data-k2lbl")===tf)return;
    var m=/translate\(\s*([-\d.]+)[ ,]+([-\d.]+)\)\s*rotate\(\s*([-\d.]+)/.exec(tf);if(!m)return;var x=+m[1],y=+m[2],r=+m[3];
    var best=null,bd=1e9;maj.forEach(function(k){var d=Math.hypot(k.mx-x,k.my-y);if(d<bd){bd=d;best=k}});
    var nx,ny,nr;
    if(best&&bd<14){nx=best.mx;ny=best.my;nr=Math.atan2(best.ox-best.ix,-(best.oy-best.iy))*180/Math.PI}
    else{nx=x;ny=y;nr=r<0?-90:90}
    var nt="translate("+nx.toFixed(2)+" "+ny.toFixed(2)+") rotate("+nr.toFixed(2)+")";
    t.setAttribute("transform",nt);t.setAttribute("dy","0");t.setAttribute("dominant-baseline","central");t.setAttribute("data-k2lbl",nt)})}
/* the 0 sits in the middle of the band like the other numbers (centered between the two ticks around it) */
function zero(){var t=document.querySelector("#k2fZero .k2f-zero-text"),tg=document.getElementById("k2v176Ticks");if(!t||!tg)return;var x=+t.getAttribute("x"),y=+t.getAttribute("y");if(!isFinite(x)||!isFinite(y))return;
  var L=[].map.call(tg.querySelectorAll("line"),function(l){return[(+l.getAttribute("x1")+ +l.getAttribute("x2"))/2,(+l.getAttribute("y1")+ +l.getAttribute("y2"))/2]});
  var a=null,b=null;L.forEach(function(m){if(m[0]<=x&&(!a||m[0]>a[0]))a=m;if(m[0]>x&&(!b||m[0]<b[0]))b=m});if(!a||!b||b[0]-a[0]>40)return;
  var ty=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]),dy=(ty-y).toFixed(2);if(t.getAttribute("dy")!==dy)t.setAttribute("dy",dy)}
window.__k2LabelFix=function(){labels();zero()};
function tick(){try{band()}catch(_e){}try{ticks()}catch(_e){}try{labels()}catch(_e){}try{zero()}catch(_e){}try{noCapsule()}catch(_e){}}
setInterval(tick,700);[200,900,2000].forEach(function(t){setTimeout(tick,t)});
})();
