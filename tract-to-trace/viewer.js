'use strict';
const $=sel=>document.querySelector(sel), $$=sel=>Array.from(document.querySelectorAll(sel));
const iconPaths={
  ear:'<path d="M5 9a7 7 0 1 1 12.8 3.9c-1.2 1.6-3.2 2.4-3.8 4.1l-.7 2a3.5 3.5 0 0 1-6.8-.9M8 9a4 4 0 1 1 7.3 2.2M8 9v1.5a2.5 2.5 0 1 1 0 5"/>',
  layers:'<path d="M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  wave:'<path d="M1 12h5l3-9 5 18 3-9h6"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  collapse:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',
  hand:'<path d="M6.5 12.6V6.4a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0V11 4.6a1.5 1.5 0 0 1 3 0v7-4.4a1.5 1.5 0 0 1 3 0v7.6c0 4.2-2.6 7.1-6.5 7.1h-.6c-2.1 0-4.2-1-5.6-3l-4-6.1a1.55 1.55 0 1 1 2.5-1.85l2.2 2.65Z" transform="translate(1 0)"/>',
  foot:'<path d="M11.6 20.8c-2-.4-2.4-2.2-2.4-4.3 0-1.9-1.4-3.4-1.8-5.2C6.5 7.8 9.8 6.7 12.8 7s5.6 2.1 4.2 4.8c-1 2-2.4 3.2-2.3 5 .2 2.5-.6 4.4-3.1 4z"/><g fill="currentColor" stroke="none"><ellipse cx="8.6" cy="4" rx="1.85" ry="2.35"/><ellipse cx="12.7" cy="3.6" rx="1.28" ry="1.7"/><ellipse cx="15.8" cy="4.4" rx="1.15" ry="1.5"/><circle cx="18.2" cy="6.1" r="1.15"/><circle cx="19.4" cy="8.5" r=".95"/></g>',
  play:'<path fill="currentColor" d="M6 4q0-1 1-.5l13 8q1 .5 0 1l-13 8q-1 .5-1-.5z"/>',
  pause:'<path stroke-width="4" d="M8 4v16M16 4v16"/>',
  info:'<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5m0-9v.4"/>',
  tag:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="8.5" r="1.2"/>',
  plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
  fit:'<circle cx="12" cy="12" r="7.1"/><circle cx="12" cy="12" r="1.2"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',
  back:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m10 6 6 6-6 6"/>',close:'<path d="M5 5l14 14m0-14L5 19"/>',
  link:'<path d="M5 19 18 6m-10 0h10v10"/>', replay:'<path d="M3 11a9 9 0 1 1 3 8M3 4v7h7"/>'
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+iconPaths[k]+'</svg>';
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const view=$('#viewer'),scene=$('#scene'),links=$('#connectors'),notes=$('#callouts'),rail=$('#chapters'),dialog=$('#reader');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const state={motor:false,auditory:false,mapping:false,leftEar:false,blocked:false,foot:false,monitor:false,index:0,list:[],labels:true,playing:false,elapsed:0,completed:false};
let inks=sensoryInks,motorFx;
let seed=11;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
$('#atmosphere').innerHTML=Array.from({length:205},()=>{
  const d=.4+rand()**3*2.2;
  return '<i style="width:'+d+'px;height:'+d+'px;left:'+(28+rand()*72)+'%;top:'+rand()*100+'%;opacity:'+(rand()*.36)+';--c:'+(rand()>.34?'#77c7d9':'#c2eeff')+'"></i>';
}).join('');

let plate,active,markers=[],orbs=[],sparks=[],serial=0,clock=0;
const camera={x:0,y:0,z:1},goal={...camera};
let w=0,h=0,unit=1,baseX=0,baseY=0;
function dimensions(){
  w=view.clientWidth;h=view.clientHeight;
  const small=innerWidth<=630,stacked=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)').matches;
  const top=stacked?41:0;
  let height=h-top;
  const [cx,cy,magnification]=plate.frame||[plate.N/2,plate.N/2,1];
  const hero=plate.key==='overview'||plate.hero,width=Math.min(height*plate.scale,w*(hero?1:.76))*magnification;
  unit=width/plate.N;
  baseX=(stacked?.50:.46)*w-unit*cx;
  baseY=top+(hero?height*.022:height*.5-unit*cy);
  if(plate.key==='foot')baseY+=width*.046;
  if(state.mapping){
    const header=stacked?46:Math.min(56,h*.092),footer=stacked?0:Math.min(55,h*.096);
    unit=Math.min(w*.98/900,(h-header-footer)/650);
    baseX=(w-unit*900)/2;
    baseY=header+(h-header-footer-unit*650)/2;
  }
  for(const m of markers){
    let left=m.side<0;
    m.tx=small ? (left?.235:.765)*w : (left?.199:.731)*w;
    if(!small && !hero&&(plate.scale>.8)){m.tx=(left?.177:.75)*w}
    m.node.hidden=false;
    if(small){m.node.style.width=(w*.23)+'px'}
    else {
      m.node.style.width='';
      const labelWidth=m.node.offsetWidth;
      m.tx=left?Math.max(m.tx,labelWidth+(stacked?10:w*.063)):Math.min(m.tx,w-labelWidth-12);
    }
    m.ty=top+height*m.y;
    m.node.style.top=m.ty+'px';
    m.node.style.left=m.tx+'px';
  }
  setHome(true);paint();
}
function setHome(now=false){
  Object.assign(goal,{z:1,x:0,y:0});
  if(now)Object.assign(camera,goal);
}
function paint(){
  const {x,y,z}=camera,X=baseX*z+x,Y=baseY*z+y,S=unit*z;
  active.style.transform='translate3d('+X+'px,'+Y+'px,0) scale('+S+')';
  if(state.mapping)mappingCase.positionTip(X,Y,S);
  $('#zoom').textContent=z.toFixed(1)+'×';
  $('#minus').disabled=goal.z<=.601;$('#plus').disabled=goal.z>=5.999;
  for(let m of markers){
    const px=X+m.ax*S,py=Y+m.ay*S,ex=m.tx-m.side*9,ey=m.ty;
    const close=(ex-px)*m.side<14;
    const visible=px>7&&px<w-7&&py>5&&py<h-5&&(!close||Math.abs(py-ey)>28||z===1);
    m.node.hidden=!visible;m.group.style.display=visible?'':'none';
    if(!visible)continue;
    const elbow=ex-(ex-px)*.36;
    const stem=ey+Math.sign(py-ey)*(m.node.offsetHeight*.45+2);
    m.line.setAttribute('d',close?'M'+px+' '+py+' L'+(m.tx+m.side*14)+' '+stem:'M'+px+' '+py+' L'+elbow+' '+ey+' H'+ex);
    m.dot.setAttribute('transform','translate('+px+' '+py+')');
  }
}
function labelLayer(){
  notes.innerHTML=links.innerHTML='';
  markers=plate.labels.map(([ax,ay,side,y,title,detail,order,to])=>{
    const node=document.createElement('button');
    node.className='callout'+(side<0?' left':'');
    node.innerHTML='<b>'+title+'</b>'+(detail?'<small>'+detail+'</small>':'');
    // In monitoring mode the pathway lessons are deliberately independent of channel order.
    const canGo=to!==undefined&&!state.monitor;
    node.title=canGo?'Explore '+state.list[to][0]:'Zoom to '+title;
    node.onclick=()=>{stop();if(canGo)show(to);else{zoomPoint(ax,ay,goal.z<1.7?2.1:1)}};
    notes.append(node);
    const group=document.createElementNS('http://www.w3.org/2000/svg','g');
    group.innerHTML='<path fill="none" stroke="#bcdaec" stroke-width="1" stroke-opacity=".58"/><g fill="'+inks[order]+'"><circle r="6" fill="#07121c" fill-opacity=".64" stroke="'+inks[order]+'" stroke-width=".9"/><circle r="2.8"/></g>';
    links.append(group);
    return {ax,ay,side,y,node,group,line:group.firstChild,dot:group.lastChild};
  });
}
function makePlate(p){
  const el=document.createElement('div'),id='i'+(++serial)+'_',N=p.N;
  el.className='plate '+p.style+(p.mirror?' mirror':'');
  el.style.width=el.style.height=N+'px';
  const g=o=>'url(#'+id+o+')';
  const dashes=inks.map((c,o)=>'<radialGradient id="'+id+o+'"><stop stop-color="'+c+'"/><stop offset=".38" stop-color="'+c+'" stop-opacity=".53"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>').join('');
  let svg='<svg class="signals" viewBox="0 0 '+N+' '+N+'"><defs>'+dashes+'</defs>';
  if(p.orientation)svg+=p.orientation;
  if(p.mirror)svg+='<g transform="translate('+N+' 0) scale(-1 1)">';
  if(['cord','crossing','thalamus','stem','entry','capsule','ventralStem','pyramids','ventral','lcst','dWave'].includes(p.key)){
    const axial=['cord','crossing','pyramids','ventral','lcst','dWave'].includes(p.key);
    const y=axial?N*(['pyramids','crossing'].includes(p.key)?.437:p.key==='ventral'?.365:.50):N*.128;
    const margin=(['stem','entry','ventralStem'].includes(p.key)?.26:.083)*N;
    const typeSize=N*clamp(14/(view.clientHeight*p.scale),.021,.036);
    svg+='<g class="orientation" fill="#dae7f3" text-anchor="middle" font-weight="700" font-size="'+typeSize+'">';
    const [left,right]=p.key==='ventralStem'?['R','L']:['L','R'];
    for(const [x,label] of [[margin,left],[N-margin,right]]){
      svg+='<circle cx="'+x+'" cy="'+y+'" r="'+typeSize+' " fill="#09141e" stroke="#8297ac" stroke-opacity=".6"/><text x="'+x+'" y="'+(y+typeSize*.36)+'">'+label+'</text>';
    }
    const offset=p.key==='ventral'?.226:p.key==='dWave'?.065:.105;
    if(axial)svg+='<text x="'+N*.5+'" y="'+N*offset+'">Dorsal</text><text x="'+N*.5+'" y="'+N*(p.key==='ventral'?.79:.927)+'">Ventral</text>';
    svg+='</g>';
  }
  for(const [x,y,o,rx,ry] of p.blobs)svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+g(o)+'" opacity=".88"/>';
  for(const [o,d,s] of p.areas)svg+='<path d="'+d+'" stroke-linecap="round" stroke="'+inks[o]+'" fill="'+(s?'none':inks[o])+'" stroke-width="'+(s||1.5)+'" opacity="'+(o?.68:.23)+'"/>';
  for(const [order,d,r] of p.paths){
    const c=inks[order];
    const stroke=(size,opacity,color=c,dx=0,dy=0,tag='')=>'<path '+tag+' d="'+d+'" stroke="'+color+'" stroke-width="'+size+'" opacity="'+opacity+'" transform="translate('+dx+' '+dy+')" />';
    svg+='<g fill="none" stroke-linecap="round" stroke-linejoin="round">';
    svg+=stroke(r*3.6,.14,'#020714')+stroke(r*2.7,.17,'#14101c');
    for(const [size,a] of [[4,.045],[3,.08],[2,.14],[1.25,.28],[.72,.85]])svg+=stroke(r*size,a);
    if(r>5){
      for(const k of [-.78,-.52,.55,.79])svg+=stroke(r*.083,.83,c,k*r,k*r*.54);
    }
    svg+=stroke(.30*r,.92,'#fff5da',0,0,'class="route"');
    svg+='</g>';
  }
  for(const [x,y,o,r] of p.hotspots){
    svg+='<g transform="translate('+x+' '+y+')" class="hot"><circle r="'+r*3.1+'" fill="'+g(o)+'"/><circle r="'+r+'" fill="'+inks[o]+'" opacity=".86"/><circle r="'+r*.5+'" fill="#fffce5"/></g>';
  }
  if(state.motor)svg+=motorExtra(p,g);
  if(p.hotspots.length&&(p.ripple||['hand','foot','receptor','lateral','medial','cord','m1Leg','m1Hand','lcst','dWave','apb','ta','stim'].includes(p.key))){
    const [cx,cy,o]=p.hotspots[0];
    svg+='<g transform="translate('+cx+' '+cy+')" fill="none" stroke="'+inks[o]+'" stroke-width="1.25"><circle class="wave" r="10"/><circle class="wave" r="15"/></g>';
  }
  if(p.key==='synapse'){
    for(let i=0;i<24;i++)svg+='<circle class="particle" r="'+(1.4+rand()*1.3)+'" fill="#ffd391"/>';
    svg+='<ellipse class="response" cx="310" cy="464" rx="161" ry="52" fill="'+g(2)+'"/>';
  }
  if(['cord','lcst','dWave'].includes(p.key)){
    const [cx,cy]=p.hotspots[0];
    for(let i=0;i<26;i++){
      let xx=cx+(rand()-.5)*26,yy=cy+(rand()-.5)*63;
      svg+='<circle class="particle" cx="'+(xx-(yy-cy)*.25)+'" cy="'+yy+'" r="'+(1+rand()*2)+'" fill="#fff3cd"/>';
    }
  }
  p.paths.forEach(([o,d,r])=>{
    svg+='<g class="orb"><circle r="'+r*3.4+'" fill="'+g(o)+'"/><circle r="'+r*.91+'" fill="'+inks[o]+'"/><circle r="'+r*.5+'" fill="white"/></g>';
  });
  if(p.mirror)svg+='</g>';
  svg+='</svg>';
  el.innerHTML=picture(p.key)+svg;
  return el;
}
function animateSignal(t){
  if(state.mapping){mappingCase.animate(t);return}
  let phase=t%1;
  if(state.motor)animateMotor(phase);
  if(plate.key==='cochlea'){
    const displacement=15*Math.sin(phase*8*Math.PI)*Math.exp(-2.4*phase);
    active.querySelector('.signals path').setAttribute('d','M219 437 Q307 '+(454+displacement)+' 397 408');
  }
  for(const [i,wave] of waves.entries()){
    const progress=(t*(plate.key==='receptor'?2:1)+i*.5)%1;
    wave.setAttribute('r',7+progress*(plate.key==='cord'?15:41));
    wave.style.opacity=.81*(1-progress)**1.8;
  }
  for(const {group,path,len,from,to} of orbs){
    const f=(phase-from)/(to-from);
    if(f<0||f>1){group.style.opacity=0;continue}
    const point=path.getPointAtLength(f*len);
    group.setAttribute('transform','translate('+point.x+' '+point.y+')');
    group.style.opacity=clamp(Math.min(f,1-f)*18,0,1);
  }
  if(plate.key==='synapse'){
    for(let i=0;i<sparks.length;i++){
      const f=clamp((phase-.45-(i%4)*.046)/.21,0,1);
      sparks[i].setAttribute('cx',235+(i*21%159)+Math.sin(i)*12*f);
      sparks[i].setAttribute('cy',397+f*52+(i%3)*2);
      sparks[i].style.opacity=Math.sin(f*Math.PI);
    }
    active.querySelector('.response').style.opacity=Math.exp(-((phase-.803)**2)/.009);
  } else {
    sparks.forEach((node,i)=>{
      let a=(i*.19+phase)%1;
      if(['axon','motorAxon'].includes(plate.key))a=phase-[.188,.494,.801][i];
      node.style.opacity=plate.particles?.49+.5*Math.cos(a*6.28):.50+.50*Math.exp(-((a)**2)/.004);
    });
  }
}
let waves=[];
function setPlate(key,transition){
  const old=active,oldPlate=plate;
  const oldCam={...camera},oldUnit=unit,ox=baseX,oy=baseY;
  plate=state.mapping?mappingCase.plate():state.auditory?auditoryPlate(key,state.leftEar):state.motor?motorPlate(key,state.foot,state.monitor,state.monitor&&state.blocked):plateData(key,state.foot,state.monitor);
  active=state.mapping?mappingCase.draw():makePlate(plate);
  scene.append(active);
  const paths=active.querySelectorAll('.route'),times=plate.times||(key==='overview'?[0,.51,.77,1]:key==='thalamus'?[0,.32,1]:key==='synapse'?[0,.49]:[0,1]);
  orbs=Array.from(active.querySelectorAll('.orb'),(group,i)=>{
    // Some auditory projections ascend on both sides at once.
    const [from,to]=plate.windows?.[i]||[times[i],times[i+1]];
    return {group,path:paths[i],len:paths[i].getTotalLength(),from,to};
  });
  plate.particles=!!active.querySelector('.particle');
  sparks=Array.from(active.querySelectorAll(plate.particles?'.particle':'.hot'));
  motorFx={release:active.querySelectorAll('.release'),conduction:active.querySelectorAll('.conduction ellipse'),contacts:active.querySelectorAll('.contactLight')};
  waves=Array.from(active.querySelectorAll('.wave'));
  $('#viewcaption').textContent=plate.caption;
  view.setAttribute('aria-label',plate.caption+'. '+state.list[state.index][4]+' Scroll or pinch to zoom. Drag to pan.');
  labelLayer();dimensions();clock=0;animateSignal(0);
  for(const child of Array.from(scene.children))if(child!==old&&child!==active)child.remove();
  if(!old)return;
  old.getAnimations().forEach(a=>a.cancel());
  if(state.mapping||oldPlate.key==='mapping'){
    old.remove();
    if(transition&&!reduce.matches&&oldPlate.key!==plate.key)active.animate([{opacity:.1},{opacity:1}],{duration:460});
    return
  }
  if(!transition||reduce.matches||oldPlate.key===key){old.remove();return}
  if(oldPlate.stemView&&plate.stemView){
    const timing={duration:820,fill:'both',easing:'cubic-bezier(.24,.59,.24,1)'};
    const from=old.style.transform,to=active.style.transform;
    old.animate([{opacity:1,transform:from},{opacity:0,transform:to}],timing).onfinish=()=>old.remove();
    active.animate([{opacity:0,transform:from},{opacity:1,transform:to}],{...timing,fill:'none'});
    for(const el of [notes,links])el.animate([{opacity:0},{opacity:0,offset:.48},{opacity:1}],{...timing,fill:'none'});
    return;
  }
  const wasOverview=['overview','motorOverview','soundOverview'].includes(oldPlate.key);
  const detail=key==='receptor'&&['hand','foot'].includes(oldPlate.key) || key==='hairCells'&&oldPlate.key==='cochlea'||wasOverview&&!['hand','foot','motorOverview','overview','stim','soundOverview'].includes(key);
  const label=wasOverview?oldPlate.labels.find(a=>a[7]===state.index):null;
  const [fx,fy]=label || oldPlate.focus;
  const u=oldCam.z*oldUnit, px=oldCam.x+ox*oldCam.z+fx*u, py=oldCam.y+oy*oldCam.z+fy*u;
  const by=detail?3.7:1.42;
  const end='translate3d('+(w*.47-by*fx*u)+'px,'+(h*.48-by*fy*u)+'px,0) scale('+u*by+')';
  const duration=detail?1080:740;
  old.animate([{opacity:1,transform:old.style.transform},{opacity:0,transform:end}],{duration:duration*.83,fill:'forwards',easing:'cubic-bezier(.32,0,.42,1)'}).onfinish=()=>old.remove();
  const size=detail?.14:.77;
  const dx=detail?px-unit*plate.N*size*.5:baseX+unit*plate.N*.115;
  const dy=detail?py-unit*plate.N*size*.5:baseY+unit*plate.N*.115;
  const start='translate3d('+dx+'px,'+dy+'px,0) scale('+(unit*size)+')';
  active.animate([{opacity:0,transform:start},{opacity:1,transform:active.style.transform}],{duration,easing:detail?'cubic-bezier(.43,.1,.19,1)':'cubic-bezier(.23,.62,.22,1)'});
  for(let n of [notes,links])n.animate([{opacity:0,offset:0},{opacity:0,offset:.52},{opacity:1}],{duration});
}
function constrain(c){
  const side=plate.N*unit*c.z;
  c.x=clamp(c.x,-baseX*c.z-side+w*.25,w*.72-baseX*c.z);
  c.y=clamp(c.y,-baseY*c.z-(plate.height||plate.N)*unit*c.z+h*.25,h*.75-baseY*c.z);
}
function zoomAt(x,y,z){
  const next=clamp(z,.60,6);
  goal.x=x-(x-goal.x)*next/goal.z;goal.y=y-(y-goal.y)*next/goal.z;goal.z=next;
  constrain(goal);
}
function zoomPoint(px,py,z){
  if(z===1)return setHome();
  goal.z=z;goal.x=w*.46-z*(baseX+unit*px);goal.y=h*.5-z*(baseY+unit*py);constrain(goal);
}
function magnify(dir){
  const z=clamp(goal.z+dir*(goal.z>=2.5?1:.5),.6,6);
  if(goal.z===1&&dir>0)zoomPoint(...plate.focus,z);
  else if(z===1)setHome();
  else zoomAt(w*.46,h*.5,z);
}
$('#plus').onclick=()=>magnify(1);$('#minus').onclick=()=>magnify(-1);$('#reset').onclick=()=>setHome();
view.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();
  const rect=view.getBoundingClientRect();
  zoomAt(e.clientX-rect.left,e.clientY-rect.top,goal.z*Math.exp(-e.deltaY*(e.deltaMode?.055:.0018)));
},{passive:false});
const touches=new Map();
function pointer(e){
  const r=view.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]
}
view.onpointerdown=e=>{
  if(e.target.closest('button')||e.button!==0)return;
  view.setPointerCapture(e.pointerId);touches.set(e.pointerId,pointer(e));view.classList.add('grabbing');
};
view.onpointermove=e=>{
  if(!touches.has(e.pointerId))return;
  const p=pointer(e),old=touches.get(e.pointerId);
  touches.set(e.pointerId,p);
  if(touches.size>1){
    const other=Array.from(touches.entries()).find(pair=>pair[0]!==e.pointerId)[1];
    const distance=a=>Math.hypot(a[0]-other[0],a[1]-other[1]);
    zoomAt(other[0],other[1],goal.z*distance(p)/Math.max(1,distance(old)));
  }else{
    goal.x+=p[0]-old[0];goal.y+=p[1]-old[1];constrain(goal);
  }
  Object.assign(camera,goal);paint();
};
view.onlostpointercapture=e=>{touches.delete(e.pointerId);if(!touches.size)view.classList.remove('grabbing')};
view.ondblclick=e=>{
  if(e.target.closest('button'))return;
  const [x,y]=pointer(e);
  if(goal.z>1.1)setHome();else zoomAt(x,y,2.1)
};
$('#labels').onclick=()=>{
  state.labels=!state.labels;
  view.classList.toggle('no-labels',!state.labels);
  $('#labels').setAttribute('aria-pressed',state.labels);
};

// Independent, synthetic recording channels. The tour clock is purposely unrelated to the trace axis.
function buildTraces(){
  const box=$('#traces');
  box.hidden=!state.monitor;
  if(!state.monitor){box.replaceChildren();return}
  const foot=state.foot;
  if(state.auditory){
    box.innerHTML=auditoryTrace();
    $$('.peak').forEach(btn=>btn.onclick=()=>choose(+btn.dataset.peak));
    return;
  }
  if(state.motor){
    box.innerHTML=motorTraces(foot,state.blocked);
    $$('.channel').forEach(btn=>btn.onclick=()=>choose(+btn.dataset.peak));
    $('#block').onchange=e=>{
      state.blocked=e.target.checked;
      stop();state.index=3;setup(true);$('#block').focus({preventScroll:true});
    };
    return;
  }
  const max=foot?60:40;
  const data=[
    [foot?'PF':'Erb’s', 'N9', [[7,3,.65],[9,-10,.75],[11.7,5,.96],[13.2,-2,.79]]],
    foot?['Lumbar','N22',[[17,2,1.6],[22,-9,1.8],[27,4,2.4]]]:['Cervical','N13',[[10,3,1.2],[13,-9,1.2],[16,5,1.3]]],
    foot?['Far-field','P31',[[31,6,1.1],[34,-9,1.7],[39,3,2]]]:['Far-field','P14',[[14,6,1.1],[18,-8,1.6],[23,3,2.3]]],
    foot?['Scalp','P37',[[32,-3,2.3],[37,10,2.6],[45,-9,3.4],[54,3,3.4]]]:['Scalp','N20',[[15,3,1.6],[20,-10,2.1],[30,8,3],[38,-2,2.5]]]
  ];
  box.innerHTML='<div class="chartnote">Simulated averages <span>Negative up ↑</span></div>'+data.map(([name,wave,peaks],ix)=>{
    const value=t=>peaks.reduce((v,[at,amp,width])=>v+amp*Math.exp(-.5*((t-at)/width)**2),0);
    const at=+wave.slice(1),x=at/max*280;
    let path='';
    for(let i=0;i<=280;i++)path+=(i?' L':'M')+i+' '+(13+value(i/280*max)).toFixed(2);
    return '<button class="channel" data-peak="'+(ix+1)+'"><span>'+name+'</span><svg aria-hidden="true" viewBox="0 0 280 26" preserveAspectRatio="none"><path d="M0 13h280" stroke="#ffffff1c"/><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="1.55" vector-effect="non-scaling-stroke"/><circle cx="'+x+'" cy="'+(13+value(at))+'" r="2.5" fill="currentColor"/></svg><b>'+wave+'</b></button>'
  }).join('')+'<div class="traceaxis"><span>0</span><span>'+max/2+'</span><span>'+max+' ms</span></div>';
  $$('.channel').forEach(btn=>btn.onclick=()=>choose(+btn.dataset.peak));
}
function buildRail(){
  rail.innerHTML=state.list.map(([name,key],i)=>'<button class="chapter" data-index="'+i+'" aria-label="'+(state.mapping?(i+1)+'. ':i?i+'. ':'')+name+'"><span class="thumb">'+(state.mapping?mappingCase.thumb(i):picture(key))+'</span><span>'+name+'</span></button>').join('');
  if(state.auditory)$$('.chapter .thumb').forEach((node,i)=>auditoryThumbnail(node,state.list[i][1],state.leftEar));
  $$('.chapter').forEach(btn=>btn.onclick=()=>choose(+btn.dataset.index));
}
function updatePlay(){
  const {playing,elapsed,index,completed,monitor}=state;
  $('#play').classList.toggle('playing',playing);
  const label=playing?'Pause':completed?'Replay':elapsed>0?'Resume':state.mapping&&mappingCase.manual?'Replay approach':state.mapping&&!index?'Play case':monitor?'Play sequence':index?'Play from here':'Play pathway';
  $('#play-text').textContent=label;
  $('#play-icon').innerHTML=icon(playing?'pause':completed?'replay':'play');
  $('#play').setAttribute('aria-label',label);
}
function show(i,transition=true){
  state.index=i;state.elapsed=0;state.completed=false;
  const [,key,cat,title,desc]=state.list[i];
  $('#category').textContent=state.auditory&&state.monitor?cat.toUpperCase().replace(/ MS$/,' ms'):cat;
  $('#title').innerHTML=title;
  $('#description').textContent=desc;
  if(state.mapping)mappingCase.panel(i);
  if(transition&&!reduce.matches)$('.copy').animate([{opacity:.12,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:420});
  $('#prev').disabled=i===0;
  $('#next').disabled=i===state.list.length-1;
  let chapter;
  $$('.chapter').forEach((node,j)=>{
    node.classList.toggle('past',j<i);
    if(j===i){node.setAttribute('aria-current','step');chapter=node}
    else node.removeAttribute('aria-current');
  });
  if(chapter.offsetLeft<rail.scrollLeft+10||chapter.offsetLeft+chapter.offsetWidth>rail.scrollLeft+rail.clientWidth-10){
    rail.scrollTo({left:chapter.offsetLeft+chapter.offsetWidth/2-rail.clientWidth/2,behavior:reduce.matches?'instant':'smooth'});
  }
  $$('.channel').forEach(node=>{
    const selected=i===Number(node.dataset.peak);
    node.setAttribute('aria-pressed',selected);
    if(!reduce.matches&&(i===0||selected||state.motor&&i===3))node.querySelector('svg').animate(
      [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{duration:1250,easing:'linear'}
    );
  });
  if(state.auditory&&state.monitor)highlightPeak(i,reduce.matches);
  setPlate(key,transition);updatePlay();
  $('#app').classList.toggle('overview',i===0&&!state.monitor&&!state.mapping);
}
function setup(first=false){
  const {motor,auditory,monitor,foot,leftEar,mapping}=state;
  const modality=mapping?'Mapping':auditory?'BAER':motor?'TcMEP':'SSEP';
  state.list=mapping?mappingCase.lessons:auditory?auditoryLessons(leftEar,monitor):motor?motorLessons(foot,monitor,state.blocked):monitor?monitoring(foot):anatomy(foot);
  $('#app').classList.toggle('mapping',mapping);
  $('.mode').hidden=mapping;
  $('.limbs').hidden=mapping;
  $('#case-mode').hidden=!mapping;
  inks=auditory?auditoryInks:motor?motorInks:sensoryInks;
  $('#app').classList.toggle('motor',motor);
  $('#app').classList.toggle('auditory',auditory);
  $('#modality').value=modality.toLowerCase();
  $('#monitor-name').textContent=modality+' ';
  $('#lower-limb').textContent=motor?'Right leg':'Right foot';
  $('.limbs').setAttribute('aria-label',auditory?'Stimulated ear':motor?'Target muscle region':'Sensory input');
  document.title=(mapping?'Brain mapping · Resection case':modality+' · '+(auditory?'Auditory pathway':motor?'Corticospinal tract':'DCML pathway'))+' · '+$('.brand span').textContent;
  const legend=auditory?['Periphery','Lower brainstem','Upper brainstem']:motor?['Corticospinal','Motor axon','Muscle']:['1st order','2nd order','3rd order'];
  $('#legend').innerHTML=legend.map(name=>'<span><i></i>'+name+'</span>').join('');
  $('#legend').setAttribute('aria-label',auditory?'Auditory pathway':motor?'Motor pathway':'Neuron order');
  $('#app').classList.toggle('monitor',monitor||mapping);
  $('#legend').hidden=monitor||mapping;
  $$('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',state.monitor===(el.dataset.mode==='monitor')));
  $$('[data-limb]').forEach(el=>{el.hidden=auditory;el.setAttribute('aria-pressed',foot===(el.dataset.limb==='foot'))});
  $$('[data-ear]').forEach(el=>{el.hidden=!auditory;el.setAttribute('aria-pressed',leftEar===(el.dataset.ear==='left'))});
  buildRail();buildTraces();show(state.index,!first);
}
function stop(){state.playing=false;updatePlay()}
function choose(i){
  if(i<0||i>=state.list.length)return;
  stop();show(i);
}
function togglePlay(){
  if(state.playing)return stop();
  if(state.mapping&&mappingCase.manual)show(3);
  if(state.completed||(state.index===0&&!state.monitor&&!state.mapping))show(state.monitor||state.mapping?0:1);
  state.playing=true;updatePlay();
}
function readRoute(){
  const route=/^#(ssep|tcmep|baer)(-monitor)?$/.exec(location.hash.toLowerCase());
  return {motor:route?.[1]==='tcmep',auditory:route?.[1]==='baer',mapping:location.hash.toLowerCase()==='#mapping',monitor:!!route?.[2]};
}
function changeMode({motor,auditory,monitor,mapping=false},write=true){
  if(mapping)monitor=false;
  if(state.mapping===mapping&&state.motor===motor&&state.auditory===auditory&&state.monitor===monitor)return;
  stop();Object.assign(state,{motor,auditory,mapping,monitor,index:0,blocked:false});
  if(write)history.pushState(null,'','#'+(mapping?'mapping':auditory?'baer':motor?'tcmep':'ssep')+(monitor?'-monitor':''));
  setup();
}
window.addEventListener('hashchange',()=>changeMode(readRoute(),false));
$('#modality').onchange=e=>changeMode({motor:e.target.value==='tcmep',auditory:e.target.value==='baer',mapping:e.target.value==='mapping',monitor:state.monitor});
$$('[data-mode]').forEach(btn=>btn.onclick=()=>changeMode({...state,monitor:btn.dataset.mode==='monitor'}));
$$('[data-ear]').forEach(btn=>btn.onclick=()=>{
  const left=btn.dataset.ear==='left';
  if(left===state.leftEar)return;
  stop();state.leftEar=left;setup();
});
$$('[data-limb]').forEach(btn=>btn.onclick=()=>{
  const foot=btn.dataset.limb==='foot';
  if(foot===state.foot)return;
  stop();state.foot=foot;setup()
});
$('#prev').onclick=()=>choose(state.index-1);$('#next').onclick=()=>choose(state.index+1);
$('#play').onclick=togglePlay;

function currentReferences(){
  return state.mapping?mappingCase.references:state.auditory?auditoryReferences:state.motor?motorReferences:references;
}
function citations(keys){
  return '<div class="references">'+keys.map(k=>{
    const [name,about,url]=currentReferences()[k];
    return '<a href="'+url+'" target="_blank" rel="noopener noreferrer" class="cite"><span>'+name+'<small>'+about+'</small></span>'+icon('link')+'</a>';
  }).join('')+'</div>';
}
function openReader(sources){
  if(state.playing)stop();
  if(state.mapping){
    $('#paper').innerHTML=mappingCase.reader(sources);
    dialog.showModal();dialog.scrollTop=0;return
  }
  const [,key,cat,title,desc,a,b,refs]=state.list[state.index];
  const notes='<p class="fine">Educational model, not a clinical instrument. AI-assisted anatomical illustrations and original vector overlays simplify individual anatomy. Magnification is relative to the current illustration. Distances, crossings in projection and animation timing are schematic.</p>';
  const intro=state.auditory?auditoryIntro:state.motor?'Follow a representative crossed projection from the left motor cortex to the right hand or shin. The spinal enlargement and nerve roots are a composite illustration. The anterior brainstem view reverses screen left and right. Labels indicate the patient’s sides.':'Follow a right-sided vibration signal through the classical three-neuron DCML pathway. For anatomical sections, compare the cord and medulla directly with the teaching atlases below.';
  const traces=state.auditory?auditoryNotes:state.motor?'The upper three rows show a stimulus train and two simulated muscle sweeps on an 80 ms scale. The last row represents a separate epidural D-wave recording after a single pulse, with a 12 ms scale. The plots use arbitrary amplitude units. Full neuromuscular block affects only the repeat muscle sweep in this comparison. The curves are teaching examples and do not define normal values, stimulation settings or alarm criteria.':'All waveforms are synthetic, with negative deflections upward and independent vertical scaling. Peak names use nominal adult latencies. Each channel has its own potential generators and electrode references. The screen is not patient data or a source of alarm thresholds.';
  $('#paper').innerHTML=sources?'<div class="eyebrow">'+$('.brand span').textContent+' · '+(state.auditory?'BAER':state.motor?'TcMEP':'SSEP')+'</div><h2 id="reader-title">Sources &amp; model notes</h2><p>'+intro+'</p>'+notes+
    '<h3>Reading a recording</h3><p>'+traces+'</p>'+
    '<h3>Controls</h3><p>Use the top dropdown to switch modalities. The left and right arrow keys step through the pathway. Space starts or pauses the tour. Scroll or pinch the illustration to zoom and drag to pan. Press 0 to recenter, L for labels, or F for full screen.</p>'+citations(Object.keys(currentReferences())):
    '<div class="eyebrow">'+cat+'</div><h2 id="reader-title">'+title.replace('<br>','')+'</h2><p>'+desc+'</p><p>'+a+'</p><p>'+b+'</p>'+
    (state.monitor?'<h3>How to read the traces</h3><p>'+(state.motor||state.auditory?traces:'These are separate channels with negative polarity up. The horizontal axis measures milliseconds after the stimulus. Each trace is scaled independently. PF stands for popliteal fossa. Select any trace to explore it.')+'</p>':'')+
    '<h3>References</h3>'+citations(refs)+notes;
  dialog.showModal();dialog.scrollTop=0;
}
$('#sources').onclick=()=>openReader(true);
$('#details').onclick=()=>openReader(false);
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
if(!document.fullscreenEnabled){$('#fullscreen').hidden=true;$('.utility .divider').hidden=true}
$('#fullscreen').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{$('#fullscreen').hidden=true;$('.utility .divider').hidden=true}
};
document.addEventListener('fullscreenchange',()=>{
  $('#fullscreen').setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen');
  $('#fullscreen').title=document.fullscreenElement?'Exit full screen (F)':'Full screen (F)';
  $('#fullscreen span').innerHTML=icon(document.fullscreenElement?'collapse':'expand');
});
window.addEventListener('keydown',e=>{
  if(dialog.open||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('select,input'))return;
  if(state.mapping&&e.key==='Escape')mappingCase.dismissTip();
  if(e.code==='Space'&&e.target.closest('button'))return;
  const commands={ArrowRight:()=>choose(state.index+1),ArrowLeft:()=>choose(state.index-1),Home:()=>choose(0),End:()=>choose(state.list.length-1),' ':togglePlay,'+':()=>magnify(1),'=':()=>magnify(1),'-':()=>magnify(-1),'0':()=>setHome(),l:()=>$('#labels').click(),f:()=>$('#fullscreen').click()};
  const fn=commands[e.key]||commands[e.key.toLowerCase()];
  if(fn){e.preventDefault();fn()}
});
let last=performance.now();
function frame(now){
  const dt=Math.min(90,now-last);last=now;
  if(!dialog.open&&!document.hidden){
    if(state.playing){
      const duration=state.mapping?mappingCase.durations[state.index]:state.monitor?8600:8100;
      state.elapsed+=dt;
      if(state.mapping)mappingCase.advance(state.elapsed/duration);
      $('#play').style.setProperty('--progress',state.elapsed/duration*100+'%');
      if(state.elapsed>=duration){
        if(state.index<state.list.length-1)show(state.index+1);
        else {state.completed=true;stop()}
      }
    }
    if(state.playing||(!reduce.matches&&state.elapsed===0)){
      clock+=dt/(plate.key==='overview'||plate.hero?3650:plate.key==='synapse'||plate.key==='nmj'?2750:2230);
      animateSignal(clock);
    }
    let dirty=false;
    for(let k of ['x','y','z']){
      const diff=goal[k]-camera[k];
      if(diff===0)continue;
      dirty=true;
      camera[k]=Math.abs(diff)<.0002||reduce.matches?goal[k]:camera[k]+diff*(1-Math.exp(-dt/72));
    }
    if(dirty)paint();
  }
  requestAnimationFrame(frame);
}
Object.assign(state,readRoute());
setup(true);
new ResizeObserver(dimensions).observe(view);
document.fonts.ready.then(dimensions);
requestAnimationFrame(frame);
