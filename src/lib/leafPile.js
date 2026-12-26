// Adapted from the user-provided leaf-pile.js; scoped to the outro lifecycle.
const TAU=Math.PI*2, rnd=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);
  return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join()+')';};

/* [normal, shaded-for-depth, weight] */
const PALETTE=[['#c8281f','#8f1414',5],['#e0452a','#a82418',3],['#a81a22','#6e0e16',4],['#ee7a22','#b85012',3],
  ['#f2b134','#c07d12',2],['#e8d23c','#a99a1c',1.3],['#9a9a2c','#5f6418',1.5],['#7a1219','#4a0a10',3],['#efe3d6','#c9b8a6',.3]];

/* ---------- procedural leaf sprites (64-unit design grid) ---------- */
function makeSprite(base,kind,P,seed){
  /* seeded RNG so each variant has its own lobes, bend and speckle */
  const rng=(s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296)(seed*9973+17);
  const cv=document.createElement('canvas');cv.width=cv.height=P;
  const c=cv.getContext('2d');c.scale(P/64,P/64);c.lineCap='round';c.lineJoin='round';
  const light=mix(base,'#ffffff',.3),warm=mix(base,'#ffb43c',.34),deep=mix(base,'#2a0508',.34),rim=mix(base,'#000000',.4);
  const pts=[],veins=[];let stem;

  if(kind===0){ /* ---- maple: 5 serrated lobes, asymmetric per variant ---- */
    const L=[1,.86+rng()*.1,.86+rng()*.1,.6+rng()*.12,.6+rng()*.12];
    const tips=[0,1,-1,2,-2].map((m,i)=>({a:m*TAU/5+(i?(rng()-.5)*.16:0),l:L[i]}));
    const R=th=>{
      let m=0;
      for(const t of tips){const d=Math.atan2(Math.sin(th-t.a),Math.cos(th-t.a));
        m=Math.max(m,t.l*Math.pow(Math.max(0,Math.cos(d*2.5)),1.5));}
      return 29*(.3+.7*m)*(1+.075*(((th/TAU+1)*11)%1));
    };
    for(let i=0;i<=240;i++){const th=i/240*TAU,r=R(th);pts.push([32+r*Math.sin(th),33-r*Math.cos(th)]);}
    for(const t of tips){
      const len=R(t.a)*.84,ex=32+len*Math.sin(t.a),ey=33-len*Math.cos(t.a);
      veins.push([32,35,ex,ey,1.1]);
      for(const f of [.34,.54,.72]){
        const px=32+(ex-32)*f,py=35+(ey-35)*f,bl=7.5*t.l*(1-f*.5);
        for(const s of [-1,1]){const a=t.a+s*.7;veins.push([px,py,px+bl*Math.sin(a),py-bl*Math.cos(a),.65]);}
      }
    }
    stem=[32,37,34+rng()*2,50,33,62];
  }else{ /* ---- pointed serrated leaf with curved midrib ---- */
    const bend=(rng()-.5)*7,W=17+rng()*4,N=70;
    const cx=t=>32+bend*Math.sin(Math.PI*t),cy=t=>4+54*t;
    const hw=t=>W*Math.pow(Math.sin(Math.PI*Math.pow(t,.78)),.9)*(1+.06*((t*14)%1));
    for(let i=0;i<=N;i++){const t=i/N;pts.push([cx(t)+hw(t),cy(t)]);}
    for(let i=N;i>=0;i--){const t=i/N;pts.push([cx(t)-hw(t)*.94,cy(t)]);}
    for(let t=0;t<.99;t+=.1)veins.push([cx(t),cy(t),cx(t+.1),cy(t+.1),1]);
    for(let t=.16;t<.84;t+=.075){const t2=t+.13;
      for(const s of [-1,1])veins.push([cx(t),cy(t),cx(t2)+s*hw(t2)*.8,cy(t2),.6]);}
    stem=[cx(1),57,cx(1)+1,60,cx(1)+1.5,63];
  }
  const outline=()=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();};

  /* stem behind blade */
  c.beginPath();c.moveTo(stem[0],stem[1]);c.quadraticCurveTo(stem[2],stem[3],stem[4],stem[5]);
  c.strokeStyle=rim;c.lineWidth=1.9;c.stroke();
  c.strokeStyle=mix(base,'#c9a070',.45);c.lineWidth=.8;c.stroke();

  /* blade body with soft drop shadow */
  c.save();outline();
  c.shadowColor='rgba(0,0,0,.32)';c.shadowBlur=2.4;c.shadowOffsetY=.9;
  const g=c.createRadialGradient(27,26,2,32,33,33);
  g.addColorStop(0,light);g.addColorStop(.45,base);g.addColorStop(1,mix(base,'#000000',.32));
  c.fillStyle=g;c.fill();c.restore();

  /* autumn gradient, veins, speckles clipped to blade */
  c.save();outline();c.clip();
  const ag=c.createLinearGradient(32,4,32,60);
  ag.addColorStop(0,warm);ag.addColorStop(.5,'rgba(0,0,0,0)');ag.addColorStop(1,deep);
  c.globalAlpha=.55;c.fillStyle=ag;c.fillRect(0,0,64,64);c.globalAlpha=1;
  c.beginPath();for(const v of veins){c.moveTo(v[0],v[1]);c.lineTo(v[2],v[3]);}
  c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=.8;c.stroke();                      /* vein shadow */
  c.save();c.translate(-.45,-.45);c.strokeStyle='rgba(255,255,255,.26)';c.lineWidth=.55;c.stroke();c.restore(); /* vein highlight */
  c.fillStyle=deep;
  for(let i=0;i<16;i++){c.globalAlpha=.05+rng()*.06;c.beginPath();c.arc(rng()*64,rng()*64,.4+rng()*1.1,0,TAU);c.fill();}
  c.restore();

  /* crisp rim */
  outline();c.strokeStyle=rim;c.globalAlpha=.5;c.lineWidth=.8;c.stroke();c.globalAlpha=1;
  return cv;
}

export function mountLeafPile(host,opts){
  opts=Object.assign({layers:6},opts||{});
  if(window.getComputedStyle(host).position==='static')host.style.position='relative';
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cvs=document.createElement('canvas');
  cvs.setAttribute('aria-hidden','true');
  cvs.style.cssText='position:absolute;left:0;bottom:0;width:100%;pointer-events:none;z-index:5;display:block';
  host.appendChild(cvs);
  const ctx=cvs.getContext('2d');
  if(!ctx){cvs.remove();return {setActive(){},destroy(){}};}

  let W=0,H=0,u=1,dpr=1,P=128,sprites=[],leaves=[],raf=0,last=0,awake=0;
  const trail=[], ptr={x:0,y:0,vx:0,vy:0,t:0,on:false};

  function buildSprites(){
    dpr=Math.min(window.devicePixelRatio||1,1.5);P=Math.round(88*dpr);
    /* sprites[set][palette][kind][variant] */
    sprites=[0,1].map(set=>PALETTE.map((p,pi)=>[0,1].map(k=>[0,1].map(v=>makeSprite(p[set],k,P,pi*7+k*3+v+set*11)))));
  }
  const total=PALETTE.reduce((s,p)=>s+p[2],0);
  const pick=()=>{let r=Math.random()*total;for(let i=0;i<PALETTE.length;i++){r-=PALETTE[i][2];if(r<=0)return i;}return 0;};

  function build(){
    W=host.clientWidth;u=clamp(W/1500,.62,1.1);
    const L=opts.layers,FLY=Math.max(30,host.clientHeight-(L*14+34)*u);H=Math.round(FLY+(L*14+34)*u);
    cvs.width=Math.round(W*dpr);cvs.height=Math.round(H*dpr);cvs.style.height=H+'px';
    leaves=[];
    for(let layer=0;layer<L;layer++){
      const d=layer/(L-1),step=(12+5*d)*u,n=Math.ceil(W/step)+3;
      for(let i=0;i<n;i++){
        const x=(i-1)*step+rnd(-step*.5,step*.5);
        const contour=7*Math.sin(x*.011+1)+5*Math.sin(x*.027+2)+3*Math.sin(x*.061);
        leaves.push({
          hx:x,hy:FLY+(22+layer*14)*u+contour*u+rnd(-5,5),hr:rnd(-Math.PI,Math.PI),
          f:(30+26*d)*u*rnd(.85,1.18)/88,m:1-.65*d,ph:rnd(0,TAU),
          sp:sprites[layer<2?1:0][pick()][Math.random()<.2+.4*d?1:0][Math.random()<.5?1:0],
          ox:0,oy:0,or:0,vx:0,vy:0,vr:0
        });
      }
    }
    draw(0);
  }

  /* ---------- physics ---------- */
  function update(dt,t){
    /* pointer decay + impulse */
    const dec=Math.pow(.86,dt*60);ptr.vx*=dec;ptr.vy*=dec;
    const sp=Math.hypot(ptr.vx,ptr.vy),R=108*u,R2=R*R;
    if(ptr.on&&sp>30){
      const s=Math.min(sp,2400),k=dt*60;
      for(const l of leaves){
        const dx=l.hx+l.ox-ptr.x,dy=l.hy+l.oy-ptr.y;
        if(dx>R||dx<-R||dy>R||dy<-R)continue;
        const d2=dx*dx+dy*dy;if(d2>R2)continue;
        const d=Math.sqrt(d2)||1,f=Math.pow(1-d/R,2)*l.m*k;
        l.vx+=(ptr.vx*.07+dx/d*s*.035)*f;
        l.vy+=(ptr.vy*.05+dy/d*s*.02)*f-(Math.random()<.35?s*.05*Math.random()*f:0);
        l.vr+=(Math.random()-.5)*9*f;
        l.vx=clamp(l.vx,-650,650);l.vy=clamp(l.vy,-650,650);
      }
    }
    /* spring-back with flutter */
    awake=0;
    for(const l of leaves){
      if(!(l.ox||l.oy||l.or||l.vx||l.vy||l.vr))continue;
      const air=clamp(-l.oy/40,0,1);
      const ax=-9*l.ox-4.4*l.vx+Math.sin(t*4.2+l.ph)*170*air;
      const ay=-9*l.oy-4.4*l.vy+Math.cos(t*3.1+l.ph)*45*air;
      const ar=-10*l.or-2.8*l.vr+l.vx*.004;
      l.vx+=ax*dt;l.vy+=ay*dt;l.vr+=ar*dt;
      l.ox+=l.vx*dt;l.oy+=l.vy*dt;l.or=clamp(l.or+l.vr*dt,-2.4,2.4);
      if(Math.abs(l.ox)+Math.abs(l.oy)<.15&&Math.abs(l.vx)+Math.abs(l.vy)<2&&Math.abs(l.or)<.01&&Math.abs(l.vr)<.05){
        l.ox=l.oy=l.or=l.vx=l.vy=l.vr=0;
      }else awake++;
    }
  }

  /* ---------- render ---------- */
  function drawTrail(now){
    for(let i=trail.length-1;i>=0;i--){
      const p=trail[i],a=(now-p.t)/900;
      if(a>=1){trail.splice(i,1);continue;}
      const al=Math.pow(1-a,2)*.17,r=(34+a*26)*u;
      for(const [dx,dy,col] of [[-5,2,'110,190,255'],[5,-1,'255,120,190'],[0,5,'255,215,110']]){
        const g=ctx.createRadialGradient(p.x+dx,p.y+dy,0,p.x+dx,p.y+dy,r);
        g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');
        ctx.fillStyle=g;ctx.fillRect(p.x+dx-r,p.y+dy-r,r*2,r*2);
      }
    }
  }
  function draw(now){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cvs.width,cvs.height);
    ctx.setTransform(dpr,0,0,dpr,0,0);drawTrail(now);
    const h=P/2;
    const time=now/1000;
    for(const l of leaves){
      // A slow travelling breeze ripples the pile without displacing its base.
      // A few lighter leaves lift higher; pointer physics remain independent.
      const gust=reduce?0:Math.pow(Math.max(0,Math.sin(time*.85-l.hx*.006)),4);
      const flutter=reduce?0:Math.sin(time*1.6+l.ph);
      const lift=gust*l.m*(l.ph>5.3?36:12)*u;
      const drift=reduce?0:(Math.sin(time*.9+l.ph)*2+gust*8)*l.m*u;
      const a=l.hr+l.or+(reduce?0:(flutter*.035+gust*.16)*l.m);
      const c=Math.cos(a)*l.f,s=Math.sin(a)*l.f;
      ctx.setTransform(c,s,-s,c,(l.hx+l.ox+drift)*dpr,(l.hy+l.oy-lift)*dpr);
      ctx.drawImage(l.sp,-h,-h);
    }
  }

  function frame(now){
    // Cap decorative rendering at 30fps, including high-refresh displays.
    if(now-last<1000/30){raf=window.requestAnimationFrame(frame);return;}
    const dt=Math.min((now-last)/1000,.05);last=now;
    update(dt,now/1000);draw(now);
    raf=(!reduce||awake||trail.length||Math.hypot(ptr.vx,ptr.vy)>30)?window.requestAnimationFrame(frame):0;
  }
  let active=false;
  const wake=()=>{if(active&&!reduce&&!raf){last=window.performance.now();raf=window.requestAnimationFrame(frame);}};
  const setActive=value=>{
    active=value;
    if(active){wake();return;}
    window.cancelAnimationFrame(raf);raf=0;ptr.on=false;ptr.vx=ptr.vy=0;trail.length=0;
  };

  /* ---------- input scoped to the decorative bottom strip ---------- */
  function onMove(e){
    const b=cvs.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    const inside=x>-60&&x<b.width+60&&y>-60&&y<b.height+20;
    if(!inside){ptr.on=false;return;}
    const now=window.performance.now(),dt=(now-ptr.t)/1000;
    if(ptr.on&&dt>0&&dt<.15){
      ptr.vx=ptr.vx*.5+(x-ptr.x)/dt*.5;ptr.vy=ptr.vy*.5+(y-ptr.y)/dt*.5;
      const lt=trail[trail.length-1];
      if(!lt||Math.hypot(x-lt.x,y-lt.y)>12){trail.push({x,y,t:now});if(trail.length>26)trail.shift();}
    }
    ptr.x=x;ptr.y=y;ptr.t=now;ptr.on=true;wake();
  }
  const onLeave=()=>{ptr.on=false;};

  buildSprites();build();
  let rt;const ro=new window.ResizeObserver(()=>{clearTimeout(rt);if(host.clientWidth!==W||host.clientHeight!==H)rt=setTimeout(build,120);});
  ro.observe(host);
  if(!reduce){
    host.addEventListener('pointermove',onMove,{passive:true});
    document.addEventListener('mouseleave',onLeave);window.addEventListener('blur',onLeave);
  }
  return{setActive,destroy(){
    window.cancelAnimationFrame(raf);clearTimeout(rt);ro.disconnect();
    host.removeEventListener('pointermove',onMove);document.removeEventListener('mouseleave',onLeave);
    window.removeEventListener('blur',onLeave);cvs.remove();
  }};
}
