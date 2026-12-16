(function(){
  if(window.__vxfrost)return; window.__vxfrost=1;
  if(Date.now()>=Date.UTC(2027,0,7))return;
  var bar=document.querySelector('[id*="header_announcements"]'); if(!bar)return;
  var NS='http://www.w3.org/2000/svg';
  var st=document.createElement('style');
  st.textContent='.vx-frost{position:absolute;left:0;right:0;pointer-events:none;z-index:9;height:22px}'+
  '.vx-frost svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 1.5px 1.5px rgba(60,96,126,.28))}'+
  '.vx-frost i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 6px 2px rgba(255,255,255,.9),0 0 2px rgba(74,128,168,.6);opacity:0;animation:vxtw 4.8s ease-in-out infinite}'+
  '@keyframes vxtw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}'+
  'body:has(header details[open]) .vx-frost,body:has(.menu-drawer[open]) .vx-frost{opacity:0}'+
  '@media (prefers-reduced-motion:reduce){.vx-frost i{animation:none;opacity:.7}}';
  document.head.appendChild(st);
  var box=document.createElement('div'); box.className='vx-frost'; box.setAttribute('aria-hidden','true');
  var grp=bar.parentElement; if(getComputedStyle(grp).position==='static')grp.style.position='relative';
  grp.appendChild(box);
  var seed=11; function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function draw(){
    seed=11; box.style.top=(bar.offsetTop+bar.offsetHeight-2)+'px';
    var w=bar.offsetWidth, x=0, d='M0 0 L0 3', icicles=[];
    while(x<w){
      var bw=16+rnd()*46, bh=2.5+rnd()*6.5, nx=Math.min(w,x+bw);
      d+=' Q'+(x+bw*.5).toFixed(1)+' '+(3+bh*2).toFixed(1)+' '+nx.toFixed(1)+' 3';
      if(rnd()<.16&&nx<w-10){var ix=x+bw*(.3+rnd()*.4),il=7+rnd()*9;icicles.push([ix,il,1.6+rnd()*1.6])}
      x=nx;
    }
    d+=' L'+w+' 0 Z';
    for(var k=0;k<icicles.length;k++){var c=icicles[k];d+=' M'+(c[0]-c[2]).toFixed(1)+' 4 Q'+(c[0]-c[2]*.4).toFixed(1)+' '+(4+c[1]*.7).toFixed(1)+' '+c[0].toFixed(1)+' '+(4+c[1]).toFixed(1)+' Q'+(c[0]+c[2]*.4).toFixed(1)+' '+(4+c[1]*.7).toFixed(1)+' '+(c[0]+c[2]).toFixed(1)+' 4 Z'}
    var svg=document.createElementNS(NS,'svg'); svg.setAttribute('viewBox','0 0 '+w+' 22'); svg.setAttribute('preserveAspectRatio','none');
    var p=document.createElementNS(NS,'path'); p.setAttribute('d',d); p.setAttribute('fill','#fff'); svg.appendChild(p);
    box.innerHTML=''; box.appendChild(svg);
    var n=Math.max(5,Math.round(w/150));
    for(var j=0;j<n;j++){var s=document.createElement('i');s.style.left=(rnd()*w)+'px';s.style.top=(1+rnd()*6)+'px';s.style.animationDelay=(-rnd()*4.8).toFixed(2)+'s';box.appendChild(s)}
  }
  draw(); var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(draw,150)},{passive:true});
})();
