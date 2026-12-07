// Adapted from the supplied Word Sphere; scoped to the contact panel.
export function mountWordSphere(stage, cv) {
var DEFAULT=["INTERNET","DATA","THE","automation","apps","cyber","Web","Knowledge","Startups","USA","NETWORK","CLOUD","tEcH","sOfTwArE","finAnCe","sEo","mObIlE","Security","privacy","Gadgets","Blogging","code","digital","al"];
var theme=getComputedStyle(stage);
function themeColor(name,fallback){return theme.getPropertyValue(name).trim()||fallback;}
var COLORS=[themeColor("--accent-purple","#6D28D9"),themeColor("--ambient-accent","#7C3AED"),themeColor("--text-primary","#2D1645"),themeColor("--text-secondary","#665575"),themeColor("--accent-text","#B91C3B")];
var ctx=cv.getContext("2d", { alpha: true });
if (!ctx) return { destroy() {}, setPaused(value) { void value; } };
var frameId=0, paused=false, inView=false, previousTime=0;
var events=new AbortController();
var W=0,H=0,R=0,DPR=Math.min(window.devicePixelRatio||1,2);
var items=[];
var rotX=0.25,rotY=0,velX=0,velY=0.006,dragging=false,lx=0,ly=0;
var hover=false,mx=0,my=0,MAXV=0.018,IDLEV=0.006;

function scramble(w){var o="",f=Math.random()<0.5;for(var i=0;i<w.length;i++){o+=(i%2===(f?0:1))?w[i].toUpperCase():w[i].toLowerCase();}return o;}
function pick(a){return a[Math.floor(Math.random()*a.length)];}

function build(words){
  var N=48;items=[];
  var ga=Math.PI*(3-Math.sqrt(5));
  for(var i=0;i<N;i++){
    var y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),t=ga*i;
    var w=words[i%words.length];
    w=w.toUpperCase();
    items.push({x:Math.cos(t)*r,y:y,z:Math.sin(t)*r,w:w,c:pick(COLORS),s:0.9+Math.random()*0.2});
  }
}

function resize(){
  var b=stage.getBoundingClientRect();W=b.width;H=b.height;
  DPR=Math.min(window.devicePixelRatio||1,2);cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
  R=Math.min(W,H)*0.34;
}
var sizeObserver=new ResizeObserver(function(){resize();draw();});
sizeObserver.observe(stage);

function draw(step=0){
  if(W<=0 || H<=0)return;
  ctx.clearRect(0,0,W,H);
  if(!dragging){
    if(hover){
      var tY=MAXV*(mx-W/2)/(W/2),tX=-MAXV*(my-H/2)/(H/2);
      velY+=(tY-velY)*0.12;velX+=(tX-velX)*0.12;
    }else{
      velY+=(IDLEV-velY)*0.04;velX+=(0-velX)*0.04;
    }
  }
  rotY+=velY*step;rotX+=velX*step;
  var cx=W/2,cy=H/2,cosY=Math.cos(rotY),sinY=Math.sin(rotY),cosX=Math.cos(rotX),sinX=Math.sin(rotX);
  var pts=[];
  for(var i=0;i<items.length;i++){
    var it=items[i];
    var x1=it.x*cosY+it.z*sinY,z1=-it.x*sinY+it.z*cosY;
    var y2=it.y*cosX-z1*sinX,z2=it.y*sinX+z1*cosX;
    pts.push({it:it,x:x1,y:y2,z:z2});
  }
  pts.sort(function(a,b){return a.z-b.z;});
  ctx.textAlign="center";ctx.textBaseline="middle";
  for(var j=0;j<pts.length;j++){
    var p=pts[j],d=(p.z+1)/2;
    var size=(16+d*14)*p.it.s*Math.max(0.6,Math.min(R/220,1));
    ctx.font="700 "+size.toFixed(1)+"px 'Segoe UI',Arial,sans-serif";
    ctx.globalAlpha=1;
    ctx.fillStyle=p.it.c;
    ctx.shadowBlur=0;
    ctx.fillText(p.it.w,cx+p.x*R*1.15,cy+p.y*R);
  }
  ctx.shadowBlur=0;ctx.globalAlpha=1;

}

stage.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse" && e.button!==0)return;dragging=true;lx=e.clientX;ly=e.clientY;stage.classList.add("contact-word-sphere--dragging");stage.setPointerCapture(e.pointerId);},{signal:events.signal});
stage.addEventListener("pointermove",function(e){
  var rc=stage.getBoundingClientRect();mx=e.clientX-rc.left;my=e.clientY-rc.top;hover=true;
  if(!dragging)return;
  var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
  velY=Math.max(-MAXV,Math.min(MAXV,dx*0.0045));velX=Math.max(-MAXV,Math.min(MAXV,-dy*0.0045));rotY+=dx*0.005;rotX-=dy*0.005;draw();
},{signal:events.signal});
function up(){dragging=false;stage.classList.remove("contact-word-sphere--dragging");}
stage.addEventListener("pointerleave",function(){hover=false;},{signal:events.signal});
stage.addEventListener("pointerup",up,{signal:events.signal});stage.addEventListener("pointercancel",up,{signal:events.signal});stage.addEventListener("lostpointercapture",up,{signal:events.signal});

function frame(time){
  var step=previousTime?Math.min((time-previousTime)/16.667,2):1;
  previousTime=time;draw(step);frameId=requestAnimationFrame(frame);
}
function sync(){
  cancelAnimationFrame(frameId);previousTime=0;
  if(!paused && inView && !document.hidden)frameId=requestAnimationFrame(frame);
}
var visibilityObserver=new IntersectionObserver(function(entries){inView=entries[0].isIntersecting;sync();});
visibilityObserver.observe(stage);
document.addEventListener("visibilitychange",sync,{signal:events.signal});
resize();build(DEFAULT);draw();
return {
  setPaused(value){paused=value;sync();},
  destroy(){cancelAnimationFrame(frameId);events.abort();sizeObserver.disconnect();visibilityObserver.disconnect();stage.classList.remove("contact-word-sphere--dragging");}
};
}
