Object.assign(KIT, (() => {
  const {mk,txt,rgb,set,ease} = AF, P = PAL;
  const C = {ink:P.INK, mid:P.MID, grid:'#dadddf', faint:'#f6f7f9', grey:'#8c949e',
    blue:rgb(P.BLUE), red:rgb(P.RED), amber:rgb(P.AMB), green:rgb(P.GRN),
    bt:rgb(P.BLUE_T), rt:rgb(P.RED_T), at:rgb(P.AMB_T), gt:rgb(P.GRN_T)};
  const group = (parent,props={})=>mk(parent,'g',props);
  const label = (g,s,x,y,size=12.5,fill=C.ink,weight=400,anchor='start') =>
    txt(g,s,{x,y,'font-size':size,fill,'font-weight':weight,'text-anchor':anchor,style:'font-variant-numeric:tabular-nums'});
  const rect=(g,x,y,width,height,fill,rx=4,stroke='none')=>mk(g,'rect',{x,y,width,height,fill,rx,stroke});
  const line=(g,x1,y1,x2,y2,stroke=C.grid,sw=1,extra={})=>mk(g,'line',{x1,y1,x2,y2,stroke,'stroke-width':sw,...extra});
  const fade=(g,t,start,span=.4)=>set(g,{opacity:ease((t-start)/span)});
  const mid=(g,s,x,y,sz=12.5,c=C.ink,weight=500)=>label(g,s,x,y,sz,c,weight,'middle');
  return {C,group,label,rect,line,fade,mid};
})());

;(() => {
for(const method of summary.querySelectorAll('details.derivation')){
if(method){
  const openMethod=()=>{if(location.hash==='#'+method.id)method.open=true;};
  for(const a of summary.querySelectorAll('a[href="#'+method.id+'"]'))a.addEventListener('click',()=>{method.open=true;});
  window.addEventListener('hashchange',openMethod);
  openMethod();
}
}
for(const stage of summary.querySelectorAll('figure .anim-stage')){
  const toolbar=document.createElement('div'),zoom=document.createElement('button'),hint=document.createElement('small');
  toolbar.className='zoom-row';
  zoom.type='button';
  hint.textContent='Swipe across the figure to read it.';
  const change=on=>{
    stage.classList.toggle('enlarged',on);
    zoom.setAttribute('aria-pressed',String(on));
    zoom.textContent=on?'Fit to width':'Enlarge figure';
    hint.hidden=!on;
    if(on){stage.tabIndex=0;stage.setAttribute('aria-label','Scrollable diagram');}
    else{stage.removeAttribute('tabindex');stage.removeAttribute('aria-label');stage.scrollLeft=0;}
  };
  change(false);
  zoom.addEventListener('click',()=>change(!stage.classList.contains('enlarged')));
  toolbar.append(zoom,hint);
  stage.after(toolbar);
}

{
 const bar=summary.querySelector('nav.route'), entries=[...bar.querySelectorAll('a')];
 const parts=entries.slice(1).map(a=>document.querySelector(a.hash));
 const navbar=document.getElementById('navbar');
 let chosen=-1, navHeight=0;
 function syncOffsets(){
   navHeight=navbar?.offsetHeight || 0;
   summary.style.setProperty('--navbar-height', navHeight+'px');
   summary.style.setProperty('--route-height', bar.offsetHeight+'px');
   updateBar();
 }
 function updateBar(){
   let row=0;
   for(const part of parts) if(part.getBoundingClientRect().top<Math.max(navHeight + bar.offsetHeight + 45, innerHeight*.25)) row++;
   if(chosen===row)return;
   chosen=row;
   for(let i=0;i<entries.length;i++){
     if(i===chosen)entries[i].setAttribute('aria-current','location');
     else entries[i].removeAttribute('aria-current');
   }
 }
 window.addEventListener('scroll',updateBar,{passive:true});
 window.addEventListener('resize',updateBar);
 const observer=new ResizeObserver(syncOffsets);
 if(navbar)observer.observe(navbar);
 observer.observe(bar);
 new ResizeObserver(updateBar).observe(summary.querySelector('main'));
 syncOffsets();
 const pin=k=>{
   const frame=window.__meta['fig-overview'].seg[k-1];
   window.__frames['fig-overview'](frame.t1-.01);
 };
 for(const a of summary.querySelectorAll('[data-row]'))a.addEventListener('click',()=>pin(Number(a.dataset.row)));
 entries[0].addEventListener('click',()=>{if(chosen>0)pin(chosen)});
}
})();

// Original overview, page 3. A reading window follows each row from left to right.
(()=>{
 const {mk,set,ease}=AF;
 const top=[155,250,349],bottom=[249,348,445],stops=[0,4.45,8.9];
 let windowRow,rail,path,dot;
 function build(g) {
   const panel=mk(g,'g',{transform:'translate(0 155)'});
   windowRow=KIT.spot(panel,680,291);
   rail=mk(g,'rect',{x:4,width:3.2,rx:1.6,fill:'#235f98'});
   path=mk(g,'line',{x1:10,'stroke-width':1.7,stroke:'#235f98'});
   dot=mk(g,'circle',{r:3.1,fill:'#235f98'});
   const src='Paper, Figure 1';
   KIT.hot(g,150,8,390,83,'The same update at every step','A recurrent network combines an input with its previous hidden state. The decoder reads out a prediction. A hidden coordinate can affect a future prediction even if the decoder ignores it now.',src);
   KIT.hot(g,29,99,174,30,'Left column','Each row changes how training sequences begin. Blue marks the encoded task state. Orange entries change the hidden coordinates while preserving the label.',src);
   KIT.hot(g,232,100,198,50,'Middle column','The vertical axis shows parameter error. Blue is a fast component. Orange is an error associated with a hidden direction. Training can miss that error or remove it slowly.',src);
   KIT.hot(g,463,100,184,50,'Right column','The solid blue curve shows short-sequence error. The dashed orange curve shows long-sequence error. Both tests start from the original, unshifted states.',src);
   KIT.hot(g,16,162,190,78,'Normal training','Training can fit all short sequences and still leave a hidden feedback weight unconstrained. The first row illustrates a possible outcome.','Section 3, Equation 5');
   KIT.hot(g,16,259,190,77,'Random augmentation','We pair each random shift with its negative. With enough independent Gaussian directions the augmented starts span the hidden space almost surely.','Section 3, Equations 6–7');
   KIT.hot(g,16,356,190,78,'Well-conditioned augmentation','The same number of shifts can cover the space more evenly. A tight frame maximises the least variance at fixed total energy.','Section 6');
   KIT.hot(g,487,289,126,32,'The green arrow','The time between the two persistent crossings of the same error threshold is the grokking delay. With sufficiently uneven coverage this can be large.','Section 4, Equation 11');
   KIT.hot(g,470,371,118,37,'A shorter wait','Better coverage can make the slow component decay faster. The actual delay also depends on how much the long and short tests respond to that component.','Sections 5–6');
 }
 function draw(t) {
   const i=t<stops[1]?0:t<stops[2]?1:2,local=t-stops[i];
   const offset=i?1-ease(local/.52):0;
   const y=top[i]-(i?top[i]-top[i-1]:0)*offset;
   const end=bottom[i]-(i?bottom[i]-bottom[i-1]:0)*offset;
   windowRow([0,y-155,680,end-y],.8);
   const x=10+655*ease((local-.38)/3.4);
   set(rail,{y:y+4,height:end-y-8});
   set(path,{y1:end,y2:end,x2:x,opacity:.9});
   set(dot,{cy:end,cx:x});
 }
 AF.run({id:'fig-overview',starts:stops,rest:13.35,T:14.2,build,draw});
})();

// Modular addition. Three applications of the same recurrence.
(()=>{
 const {C,label,rect,mid,line,group}=KIT,{mk,set,note,caps,ease,clamp}=AF,src='Section 2.1, illustrative action sequence';
 const g0={},rows=[],pips=[],arcs=[],cx=154,cy=166,polar=(u,r)=>[cx+r*Math.sin(Math.PI*u/2),cy-r*Math.cos(Math.PI*u/2)];
 function build(g){
  note(caps(g,'ADDITION MODULO FOUR',cx,23,C.mid),'Four states on a ring','Start at state 1 and count clockwise. One turn adds four, returning to the same state.',src);
  mk(g,'circle',{cx,cy,r:99,stroke:C.grid,'stroke-width':2,fill:'none'});
  for(let i=0;i<4;i++){
    const [x,y]=polar(i,99),[a,b]=polar(i+.19,99),[c,d]=polar(i+.81,99);
    const path=mk(g,'path',{d:'M'+a+' '+b+' A99 99 0 0 1 '+c+' '+d,fill:'none',stroke:C.blue,'stroke-width':3,pathLength:1,'stroke-linecap':'round'});
    arcs.push(path);
    const circle=mk(g,'circle',{cx:x,cy:y,r:18.5,fill:C.faint,stroke:C.grid,'stroke-width':1.1});
    const text=mid(g,String(i),x,y+6.5,19,C.ink,700);pips.push({circle,text});
  }
  g0.hand=line(g,cx,cy,cx+71,cy,C.blue,2.2,{'stroke-linecap':'round'});
  g0.tip=mk(g,'circle',{r:5.3,fill:C.blue});
  mk(g,'circle',{cx,cy,r:5.6,fill:C.blue,stroke:'white','stroke-width':1.5});
  mid(g,'Illustrative sequence',cx,315,12,C.mid);
  line(g,297,20,297,313);
  caps(g,'ACTIONS',329,23,C.mid,'start');
  note(caps(g,'TARGET VECTOR',568,23,C.mid),'Each position represents a state','The target has four coordinates, numbered 0 to 3. A single one marks the current state. Each action permutes those entries.',src);
  for(let j=0;j<4;j++)mid(g,String(j),503+43*j,49,12,C.mid,600);
  for(let i=0;i<4;i++){
   const r=group(g),y=77+i*55;
   label(r,['Start at 1','1 + 2','3 + 1','0 + 3'][i],329,y+5,15,C.ink,600);
   const v=[1,3,0,3][i];
   mid(r,'→  '+v,444,y+5,15,C.blue,700);
   for(let j=0;j<4;j++){
     const x=503+43*j;
     rect(r,x-18,y-17,36,34,j===v?C.bt:C.faint,5);
     mid(r,String(+(v===j)),x,y+5.5,16,j===v?C.blue:C.mid,j===v?700:400);
   }
   rows.push(r);
  }
  note(label(g,'Check the output after every action.',329,303,13.5,C.green,700),'Every-step supervision','For this sequence the network must give the vectors for states 3, 0 and 3. A correct last answer cannot cancel an earlier squared error.','Section 2.2, Equation 5');
 }
 function draw(t){
   const p=[ease((t-.45)/2.25),ease((t-3.58)/2.05),ease((t-6.81)/2.69)];
   const u=1+2*p[0]+p[1]+3*p[2],where=Math.round(u)%4,[a,b]=polar(u,69);
   set(g0.hand,{x2:a,y2:b});set(g0.tip,{cx:a,cy:b});
   const step=t<3.2?0:t<6.45?1:2,begin=[1,3,0][step],hops=[2,1,3][step];
   pips.forEach(({circle,text},i)=>{
     set(circle,{fill:i===where?C.blue:C.faint,stroke:i===where?C.blue:C.grid});
     set(text,{fill:i===where?'#fff':C.ink});
     const d=(4+i-begin)%4;
     set(arcs[i],{'stroke-dasharray':(d>=hops?0:clamp(hops*p[step]-d))+' 1',opacity:d<hops?.9:0});
   });
   rows.forEach((r,i)=>set(r,{opacity:i===0?1:ease((p[i-1]-.57)/.43)}));
 }
 AF.run({id:'fig-clock',starts:[0,3.2,6.45],rest:10.05,T:10.85,build,draw});
})();

// A linear shift register produces a delayed, exactly computable first failure.
(()=>{
 const {C,group,label,rect,mid,line}=KIT,{mk,set,ease,caps,note}=AF,e={},cells=[],src='Illustrative construction for the reset loss in Equation 5';
 const knob=document.getElementById('leak'),out=document.getElementById('leak-val');
 function build(g){
   caps(g,'WHEN THE HIDDEN CELLS REACH THE OUTPUT',19,22,C.mid,'start');
   label(g,'Illustration  ·  four task states',660,22,12,C.mid,500,'end');
   line(g,18,35,660,35);
   rect(g,540,43,120,228,C.rt,5);set(g.lastChild,{opacity:.37});
   const xs=[205,303,401,499,600];
   label(g,'Action',20,68,13,C.mid,600);
   note(label(g,'Correct state',20,110,13.5,C.blue,700),'The intended update','The fourth action adds zero to state 3. The correct output is still the vector for state 3.',src);
   note(label(g,'Extra coordinates',20,158,13.5,C.amber,700),'Three spare coordinates','On every update a new value enters the first cell, and the previous two values shift one cell to the right. The decoder ignores all three cells.',src);
   label(g,'after each step',20,177,12,C.mid);
   note(label(g,'Score for state 3',20,220,13.3,C.ink,600),'Score for the correct final state','The visible part of the recurrence follows the modular sum for the first three updates. The last action adds zero to the sum.',src);
   note(label(g,'Score for state 0',20,254,13.3,C.ink,600),'An extra term at the fourth update','This coordinate receives the previous rightmost hidden value times the leakage weight. On step four the previous value is one for the first time.',src);
   xs.forEach((x,i)=>{
     mid(g,['Reset','+ 2','+ 1','+ 3','+ 0'][i],x,68,13.5,i===4?C.red:C.mid,600);
     const row=group(g),task=[1,3,0,3,3][i];
     mk(row,'circle',{cx:x,cy:105,r:16,fill:C.bt});mid(row,''+task,x,111,16,C.blue,700);
     for(let j=0;j<3;j++){
      const X=x+23*(j-1),filled=j<i;
      rect(row,X-10,145,20,27,filled?C.at:C.faint,3,filled?C.amber:'#ddd');
      mid(row,filled?'1':'0',X,163,13,filled?C.amber:C.mid,600);
     }
     mid(row,task===3?'1':'0',x,220,16,C.ink,600);
     const zero=mid(row,String(+(task===0)),x,254,16,C.ink,600);
     if(i===4)e.score=zero;
     cells.push(row);
   });
   e.leak=AF.arrow(g,C.red,[[522,175],[522,188],[556,188],[556,248],[575,248]]);
   e.arrow=mk(g,'circle',{cx:522,cy:158,r:13.5,fill:'none',stroke:C.red,'stroke-width':1.6});
   line(g,18,279,660,279);
   label(g,'Additions 1–3',20,305,13,C.mid,600);label(g,'Zero error',174,305,14,C.green,700);
   e.final=group(g);
   label(e.final,'Step 4',341,305,13,C.mid,600);
   e.verdict=label(e.final,'',414,305,14,C.red,700);
 }
 function draw(t){
   const amp=Number(knob.value);
   [0,.7,2.85,4.05,7.44].forEach((s,i)=>set(cells[i],{opacity:ease((t-s)/.67)}));
   const hi=ease((t-5.18)/.64),leak=ease((t-6.66)/1.57);
   set(e.arrow,{opacity:hi*+(amp>0)});e.leak(leak,amp?1:0);
   e.score.textContent=amp.toFixed(2);set(e.score,{fill:amp?C.red:C.ink});
   e.verdict.textContent=amp===0?'Exact output':amp<1?'Right label, wrong vector':amp===1?'A tie between 0 and 3':'Wrong label  ·  predicts 0';
   set(e.verdict,{fill:amp===0?C.green:amp<1?C.amber:C.red});
   set(e.final,{opacity:ease((t-8.14)/.72)});out.value='β = '+amp.toFixed(2);
 }
 AF.run({id:'fig-memory',starts:[0,2.7,6.38],rest:9.84,T:10.64,build,draw});
 const fig=knob.closest('figure'),last=fig.querySelector('.anim-cap p:last-child');
 knob.addEventListener('input',()=>{
   window.__frames['fig-memory'](9.84);
   knob.setAttribute('aria-valuetext',knob.value+'. '+e.verdict.textContent);
   const body= +knob.value===0?'The memory still fills up. With no path back into the output, the last answer stays exactly right.':+knob.value<1?'The correct state 3 still has the highest score. The extra score for state 0 makes the squared error positive.':+knob.value===1?'Both states 0 and 3 score one. The target is a one for state 3 alone.':'State 0 now scores '+Number(knob.value).toFixed(2)+', beating the correct state 3, which scores one.';
   last.replaceChildren(last.querySelector('strong'),document.createTextNode(' '+body));
 });
})();

// Balanced source augmentation. The decoder keeps coordinates one and two.
(() => {
  const {mk,txt,set,note,caps,rgb,ease,arrow} = AF;
  const blue=rgb(PAL.BLUE), amber=rgb(PAL.AMB), green=rgb(PAL.GRN);
  const {INK,MID}=PAL, S=KIT.space(172,171), e={}, rows=[];
  const P=(u,v,w=0)=>[96*(v-.35),96*w,96*(u-.35)];
  const drawPath=(p,stroke,w,d='')=>mk(p,'path',{d,fill:'none',stroke,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
  const word=(p,s,x,y,size=13,fill=INK,weight=500,anchor='start')=>txt(p,s,{x,y,'font-size':size,fill,'font-weight':weight,'text-anchor':anchor});
  function token(parent,i){
    const n=mk(parent,'g');
    mk(n,'circle',{r:11,fill:blue,stroke:'white','stroke-width':1.5});
    word(n,String(i),0,4.5,13,'white',700,'middle');
    return n;
  }
  function sign(parent,positive){
    const n=mk(parent,'g');
    mk(n,'rect',{x:-8,y:-8,width:16,height:16,rx:4,fill:amber,stroke:'white','stroke-width':1.3});
    drawPath(n,'white',1.6,'M-3.5 0H3.5'+(positive?'M0 -3.5V3.5':''));
    return n;
  }
  function build(g,svg){
    S.drag(svg,.35,.19);
    note(caps(g,'HIDDEN SPACE',172,22,MID),'The hidden space','Here the decoder reads the two coordinates in the grid plane and ignores height. Each point is an initial state for a separate rollout.','Section 3, illustration in three dimensions');
    word(g,'Drag to rotate',172,330,11.5,MID,500,'middle');
    drawPath(g,'#dedfe3',1,'M345 18V331');
    e.scene=mk(g,'g');
    const plane=e.plane=mk(e.scene,'g');
    e.tile=mk(plane,'path',{fill:rgb(PAL.BLUE_T),'fill-opacity':.58,stroke:rgb(PAL.BLUE_S),'stroke-width':1});
    e.mesh=drawPath(plane,rgb(PAL.BLUE_S),.75);
    e.joints=mk(g,'g');
    e.origin=mk(e.joints,'circle',{r:3.6,fill:INK,stroke:'white','stroke-width':1});
    e.below=mk(e.scene,'g');
    e.lower=drawPath(e.below,green,3);
    e.diff=mk(e.scene,'g');
    e.shaft=drawPath(e.diff,green,3);
    e.head=mk(e.diff,'path',{d:'M0 0L-5 10H5Z',fill:green});
    e.tail=mk(e.below,'circle',{r:3.2,fill:green});
    note(caps(g,'HIDDEN START',439,22,MID),'Starting a rollout','Each blue circle marks a reset state. The two amber offsets change its last coordinate by equal amounts with opposite signs. We chose a displacement of one unit here.','Illustration of Equations 6–7');
    note(caps(g,'DECODED',608,22,MID),'Same label, same targets','The decoder drops the last coordinate. All three starts for a given label have the same correct output after any given sequence of actions.','Equations 2 and 8');
    [0,1].forEach(i=>{
      const y=80+95*i,r={i,y};
      r.axis=drawPath(e.joints,blue,1.8);
      r.reset=token(e.joints,i);
      r.base=mk(g,'g');
      set(token(r.base,i),{transform:'translate(387 '+y+')'});
      const components=i?'0, 1':'1, 0';
      word(r.base,'('+components+',   0)',447,y+5,15,blue,600,'middle');
      r.arrow=arrow(g,blue,[[497,y],[557,y]]);
      r.result=mk(g,'g');
      mk(r.result,'rect',{x:568,y:y-18,width:80,height:36,rx:6,fill:rgb(PAL.BLUE_T)});
      word(r.result,'('+components+')',608,y+5,16,blue,700,'middle');
      r.forks=[1,-1].map(k=>{
        const b={k,line:drawPath(e.scene,amber,1.5),point:sign(e.scene,k>0),pair:mk(g,'g')};
        set(b.line,{'stroke-dasharray':'4 3'});
        const sy=y-27*k;
        set(sign(b.pair,k>0),{transform:'translate(387 '+sy+')'});
        word(b.pair,'('+components+', '+(k>0?'+':'−')+'1)',447,sy+5,15,amber,600,'middle');
        b.link=drawPath(b.pair,amber,1.45,'M497 '+sy+'H512Q521 '+sy+' 521 '+(sy+9*k)+'V'+y);
        set(b.link,{pathLength:1});
        return b;
      });
      rows.push(r);
    });
    drawPath(g,'#e2e4e7',1,'M370 128H657M370 228H657');
    const summary=(heading,detail,y,c,desc,src)=>{
      const row=mk(g,'g');
      note(word(row,heading,373,y,13,c,600),heading,desc,src);
      word(row,detail,648,y,14,c,700,'end');
      return row;
    };
    e.start=summary('Reset states alone','2 directions',255,blue,
      'The two one-hot vectors span the plane at height zero. No linear combination of them can change height.','Proposition 3.1');
    e.delta=summary('Pair difference','(0, 0, 2)',287,green,
      'Subtract the lower point from the upper one in either pair. The first two coordinates cancel, leaving a vertical vector that the decoder maps to zero.','Equation 6 and Appendix A.3');
    e.all=summary('All six starts','3 directions',319,green,
      'The reset vectors and one vertical difference span all three dimensions. In general, h − d independent directions in the decoder kernel suffice when the reset states span d dimensions.','Proposition 3.1');
  }
  function draw(t,life=0){
    const E=(a,b)=>ease((t-a)/(b-a));
    S.view(-.75+.07*Math.sin(.64*life),.48+.035*Math.sin(.51*life));
    const origin=P(0,0), [ox,oy]=S.pt(origin);
    set(e.origin,{cx:ox,cy:oy});
    const l=-.65,h=1.35;
    set(e.tile,{d:S.path([P(l,l),P(h,l),P(h,h),P(l,h)],true)});
    set(e.mesh,{d:[-.5,0,.5,1].map(a=>S.path([P(a,l),P(a,h)])+S.path([P(l,a),P(h,a)])).join('')});
    const order=[[e.plane,0]];
    for(const r of rows){
      const a=1-r.i,b=r.i, t0=.35+.92*r.i, f=E(t0,t0+.66);
      const q=P(a,b), [x,y]=S.pt(q);
      set(r.axis,{d:S.path([origin,P(a*f,b*f)]),opacity:f});
      const op=E(t0+.36,t0+.73);
      set(r.reset,{transform:'translate('+x+' '+y+')',opacity:op});
      set(r.base,{opacity:op});r.arrow(E(t0+.63,t0+1.08),1);
      set(r.result,{opacity:E(t0+.87,t0+1.2)});
      const start=3.42+r.i*1.42, spread=E(start,start+.97);
      for(const v of r.forks){
        const tip=P(a,b,spread*v.k),[tx,ty,tz]=S.pt(tip),rear=v.k<0;
        set(v.line,{d:S.path([q,tip]),opacity:spread*(rear?.82:1)});
        set(v.point,{transform:'translate('+tx+' '+ty+') scale('+(rear?.91:1)+')',opacity:E(start+.08,start+.52)});
        // Plane depth is split at each reset location, so a lower point is always behind the grid.
        order.push([v.line,v.k*.5],[v.point,v.k+tz*.0001]);
        set(v.pair,{opacity:E(start+.57,start+.99)});
        set(v.link,{'stroke-dasharray':E(start+.93,start+1.35)+' 1'});
      }
    }
    set(e.start,{opacity:E(2.53,3.02)});
    const delta=E(6.93,7.83),shift=E(7.94,9.04);
    const height=-1+delta*2,from=P(1-shift,0,-1),to=P(1-shift,0,height);
    const [bx,by]=S.pt(from),[tx,ty]=S.pt(to);
    set(e.diff,{opacity:E(6.93,7.26)});
    set(e.below,{opacity:E(6.93,7.26)});
    set(e.lower,{d:S.path([from,P(1-shift,0,Math.min(height,0))])});
    set(e.shaft,{d:S.path([P(1-shift,0,0),P(1-shift,0,Math.max(0,height))])});
    set(e.head,{transform:'translate('+tx+' '+ty+')',opacity:E(7.11,7.4)});
    set(e.tail,{cx:bx,cy:by});
    order.push([e.below,-.25],[e.diff,2]);S.stack(e.scene,order);
    set(e.delta,{opacity:E(7.56,8.02)});
    set(e.all,{opacity:E(9.17,9.74)});
  }
  AF.run({id:'fig-sources',build,draw,idle:true,starts:[0,3.25,6.7],rest:10.13,T:10.93});
})();

// The intertwining identity as a commutative diagram.
(()=>{
 const {C,label,mid,rect,group,line}=KIT,{mk,set,note,caps,ease}=AF;
 const src='Theorem 3.3 and Appendix A.5',arrows=[],states=[],ops=[],arcs=[],e={};
 const X=i=>129+i*155;
 function build(g){
   caps(g,'TWO ROUTES TO THE SAME OUTPUT',18,22,C.mid,'start');
   note(label(g,'O Rₐ = Pₐ O',649,24,18,C.green,700,'end'),'One law for every hidden state','For any action a and hidden vector z, updating z and reading its output gives the same vector as applying Pₐ to the current output Oz.',src);
   line(g,18,38,662,38);
   note(label(g,'Hidden',16,95,13,C.amber,700),'Internal states','The upper row can use all h coordinates. Its recurrent matrices can change coordinates the decoder ignores.',src);
   note(label(g,'Task',16,228,13,C.blue,700),'Decoded states','The lower row follows modular addition. Here e₁, e₃ and e₀ are one-hot vectors, and the actions add 2, 1 and 3 modulo four.',src);
   const names=['z₀','z₁','z₂','z₃'],obs=['e₁','e₃','e₀','e₃'];
   for(let i=0;i<4;i++){
     const a=X(i),v=group(g),u=group(g),w=group(g);
     states.push([v,u,w]);
     rect(v,a-30,70,60,42,C.at,7);
     mid(v,names[i],a,98,20,C.amber,700);
     rect(u,a-30,203,60,42,C.bt,7);mid(u,obs[i],a,231,20,C.blue,700);
     arrows.push(AF.arrow(w,C.green,[[a,116],[a,199]]));
     const l=label(w,'O',a+12,164,14,C.green,700);
     if(i===0)note(l,'Decode','The map O discards the invisible coordinates. At reset, the encoder E and decoder O satisfy OE = I.',src);
     if(i===3)continue;
     const j=group(g),h=group(g);ops.push([j,h]);
     arcs.push([AF.arrow(j,C.amber,[[a+34,91],[X(i+1)-34,91]]),AF.arrow(h,C.blue,[[a+34,224],[X(i+1)-34,224]])]);
     const act=['₂','₁','₃'][i];
     const l1=mid(j,'R'+act,a+77,78,15,C.amber,700),l2=mid(h,'P'+act,a+77,213,15,C.blue,700);
     if(i===0){
       note(l1,'Recurrent update','R₂ is the learned hidden-state update for the action +2. Its hidden output need not be unique.',src);
       note(l2,'Task update','P₂ is the known permutation that adds 2 modulo 4. It acts on the four output coordinates.',src);
     }
   }
   rect(g,17,270,645,49,C.gt,7);
   e.words=mid(g,'',339,300,15,C.green,700);
 }
 function draw(t){
   const f=(s,u=.48)=>ease((t-s)/u);
   const times=[[0,3.46,.28],[1.45,2.57,1.98],[7.34,7.84,7.5],[8.91,9.33,9.0]];
   states.forEach((row,i)=>row.forEach((v,j)=>{
     const q=(j===2&&i===0)?f(3.34):f(times[i][j]);set(v,{opacity:q});
     if(j===2)arrows[i](f(i===0?3.26:times[i][2],.71));
   }));
   const start=[[.55,4.09],[6.54,7.03],[8.05,8.57]];
   ops.forEach((row,i)=>row.forEach((v,j)=>{const a=start[i][j];set(v,{opacity:f(a)});arcs[i][j](f(a,.85));}));
   e.words.textContent=t<3.2?'First route    ·    Update the hidden state, then decode.':t<6.47?'Second route    ·    Decode first, then add 2. Both reach state 3.':'Each new action gives another copy of the same identity.';
 }
 AF.run({id:'fig-law',starts:[0,3.2,6.47],rest:10.28,T:11.08,build,draw});
})();

// Figure 2 from the manuscript. Only the reading window and the right-hand guide move.
(() => {
  const {mk,txt,note,set,caps,ease}=AF;
  const {MID,INK}=PAL;
  const src='Section 4, Figure 2';
  const label=(g,s,x,y,size=13,fill=INK,weight=500)=>
    txt(g,s,{x,y,fill,'font-size':size,'font-weight':weight});
  const entries=[];
  let spot;
  function build(g) {
    // Here the embedded 1600 × 1000 image fills (8,20,448,280).
    spot=KIT.spot(mk(g,'g',{transform:'translate(45 41)'}),397,224);
    KIT.hot(g,9,43,29,222,'Accuracy','Higher means more correct answers. Four possible states make one in four the chance level for a uniform guess. The delay theorem later in the post uses a separate squared-error metric.',src);
    KIT.hot(g,44,268,396,29,'Optimisation steps','Each marker evaluates the same recurrent model at a training checkpoint. The spacing of the positive powers of ten compresses later training.',src);
    KIT.hot(g,48,45,122,38,'Three test lengths','Blue tests one update, orange tests ten, and green tests one hundred. The colours identify how long we run the model at a checkpoint.',src);
    mk(g,'path',{d:'M463 25V295',stroke:'#dce0e5',fill:'none'});
    note(caps(g,'ONE TRAINING RUN',481,39,MID,'start'),'Linear recurrent model','In this run, seed 0, the model has four task states and eight hidden coordinates. We train on three actions per sequence with the augmented pool of initial states.',src);
    label(g,'Train on length 3',481,66,17,INK,700);
    function entry(y,colour,title,detail){
      const row=mk(g,'g');
      mk(row,'line',{x1:481,x2:506,y1:y-4,y2:y-4,stroke:colour,'stroke-width':2});
      mk(row,'circle',{cx:493.5,cy:y-4,r:3.4,fill:colour});
      label(row,title,516,y,14,INK,700);
      const detailText=label(row,detail,481,y+22,12.6,MID,500);
      entries.push({row,detailText});
    }
    entry(108,'#1f77b4','Length 1','Accuracy rises first.');
    entry(178,'#ff7f0e','Length 10','More training is needed.');
    entry(248,'#2ca02c','Length 100','Near chance, then a jump.');
  }
  function draw(t) {
    const E=(a,b)=>ease((t-a)/(b-a));
    const first=E(.4,1.8), next=E(3.45,5.3), last=E(6.85,8.55), release=E(9.08,10.05);
    const x=142*next+58*last;
    const width=108+132*first-100*next-26*last;
    spot([x,0,width,224],.78*E(.2,.62)*(1-release));
    [0,3.28,6.65].forEach((start,i)=>{
      set(entries[i].row,{opacity:E(start+.22,start+.72)});
      set(entries[i].detailText,{opacity:E(start+1.78,start+2.27)});
    });
  }
  AF.run({id:'fig-delay',starts:[0,3.28,6.65],rest:10.4,T:11.2,build,draw});
})();

// The visible error derivative for a one-dimensional hidden feedback path.
(()=>{
 const {C,label,mid,rect,group,line}=KIT,{mk,set,note,caps,clamp,ease}=AF;
 const e={},bars=[],src='Illustrative derivative using Definition 4.2, with unit output direction';
 const Q=k=>(k-1)*(2*k-1)/6,ks=[3,10,30],xs=i=>50+13.4*(i-1);
 function build(g){
  note(caps(g,'OUTPUT SENSITIVITY AT EACH STEP',21,23,C.mid,'start'),'What a bar measures','Change the leakage coefficient by a tiny amount. Each bar gives the length of the first-order output change per unit change of that coefficient. The first output sees no leak.',src);
  line(g,481,17,481,307);
  for(const i of [0,10,20,30]){
   const y=238-i*6;
   line(g,40,y,448,y,i===0?C.mid:C.grid,.9);label(g,String(i),31,y+4,12,C.mid,400,'end');
  }
  for(let i=1;i<=30;i++){
    const b=rect(g,xs(i)-5,238,10,0,i<=3?C.blue:C.red,1.6);
    bars.push(b);
    if([1,3,10,20,30].includes(i))mid(g,String(i),xs(i),259,11.5,C.mid,500);
  }
  e.mark=line(g,0,47,0,239,C.amber,1.2,{'stroke-dasharray':'3 3'});
  mid(g,'Step within a sequence',243,282,13,C.mid,500);
  label(g,'Illustrative linear response',19,309,11.5,C.mid,500);
  const a=label(g,'Rollout length',503,50,13.2,C.mid,600);
  note(a,'Test horizon','Each new test uses the same network. Only the number of times we apply its recurrent rule changes.',src);
  e.k=label(g,'',503,86,27,C.ink,700);
  line(g,501,106,658,106);
  note(label(g,'Mean square',503,132,13.2,C.mid,600),'Averaging over prefixes','Take each visible bar height, square it and average over all steps, including the zero at step one. The result is the sensitivity of the squared-error criterion to this particular path.',src);
  e.q=label(g,'',503,168,26,C.red,700);
  line(g,501,187,658,187);
  note(label(g,'Relative to length 3',503,213,13.2,C.mid,600),'Same coefficient, longer sequence','The ratio divides the mean squared sensitivity at the chosen horizon by its value at length three. This is an analytic example of amplification, not a measurement of a trained network.',src);
  e.r=label(g,'',503,249,26,C.red,700);
  e.hint=label(g,'',503,292,12.5,C.mid,600);
  e.under=rect(g,43,239,40,3,C.blue,1);
 }
 function draw(t){
   const k=1+Math.round(2*clamp((t-.45)/2.12)+7*clamp((t-3.42)/2.48)+20*clamp((t-6.74)/2.91));
   bars.forEach((b,i)=>{const h=i<k?6*i:0;set(b,{y:238-h,height:h});});
   set(e.mark,{x1:xs(k)+7,x2:xs(k)+7});
   e.k.textContent=k+(k===1?' step':' steps');e.q.textContent=Q(k).toFixed(2);
   e.r.textContent=(Q(k)/Q(3)).toFixed(1)+'×';e.hint.textContent=k<=3?'Training lengths':'Same weights';
   for(const el of [e.r,e.q])set(el,{fill:k<=3?C.blue:C.red});
 }
 AF.run({id:'fig-response',starts:[0,3.2,6.48],rest:10.15,T:10.95,build,draw});
})();

// A transparent local surrogate. This does not simulate full nonlinear training.
(()=>{
 const {C,rect,line,mid,label,group}=KIT,{mk,set,caps,note,ease,clamp}=AF;
 const src='Illustrative same-mode model, Corollary 4.1',e={};
 const length=document.getElementById('horizon'),rate=document.getElementById('rate'),Q=k=>(k-1)*(2*k-1)/6;
 const X=t=>68+2.34*t,Y=y=>53+22.4*(-2-y),y0=Y(-8);
 function build(g){
  note(caps(g,'HALF MEAN SQUARED ERROR  ·  LOG SCALE',19,23,C.mid,'start'),'The error criterion','We take half the average squared output error over all prefixes. Each straight line here represents exponential decay on a log scale.','Section 4, Equation 10');
  for(const [d,s] of [[-2,'10⁻²'],[-4,'10⁻⁴'],[-6,'10⁻⁶'],[-8,'10⁻⁸'],[-10,'10⁻¹⁰']]){
    label(g,s,56,Y(d)+4,12.2,d===-8?C.amber:C.mid,500,'end');
    line(g,X(0),Y(d),X(160),Y(d),d===-8?C.amber:C.grid,d===-8?1.6:.8,{'stroke-dasharray':d===-8?'5 4':'none'});
  }
  for(let t=0;t<=160;t+=40){
    mid(g,String(t),X(t),254,12,C.mid);
    line(g,X(t),53,X(t),232,'#bcc3c9',.85,{'stroke-dasharray':'2 4'});
  }
  mid(g,'Training time in the local model',254,279,13,C.mid,500);
  note(label(g,'Dashed line   ·   error threshold',68,312,12.5,C.amber,650),'Persistent crossing','The clock stops when the error falls below the threshold and stays there. These illustrative exponentials are decreasing. The paper’s definition also applies to curves that can rise again.',src);
  e.band=rect(g,X(0),53,1,179,C.at,0);
  line(g,463,14,463,318);
  e.entries=[C.blue,C.red].map((color,i)=>{
    const y=85+65*i,v=group(g);
    const name=label(v,'',485,y,14.3,color,700),value=label(v,'',652,y,16,color,700,'end');
    const curve=line(g,0,0,0,0,color,2.4);
    const cross=mk(g,'circle',{r:4.2,fill:color,stroke:'#fff','stroke-width':1.1});
    const dot=mk(g,'circle',{r:3.2,fill:color});
    const timeLabel=label(v,i?'Long sequence':'Training length',485,y+21,12,C.mid);
    note(timeLabel,i?'Longer evaluation':'Short evaluation',i?'The same decaying parameter error has a larger effect when we reuse the transition more times. The test length sets that effect in this example.':'The short sequence contains three updates. In the example from the previous figure, its mean squared sensitivity is 5/3.',src);
    return {v,name,value,curve,cross,dot};
  });
  caps(g,'TIME TO THRESHOLD',485,35,C.mid,'start');
  e.total=group(g);
  line(e.total,483,198,656,198);
  note(label(e.total,'Grokking delay',485,228,15,C.ink,700),'One rate, two sensitivities','Subtract the short crossing time from the long one. Holding both lengths fixed and doubling the rate halves this delay. This is a local calculation in continuous time.',src);
  e.value=label(e.total,'',485,269,25,C.red,700);
  label(e.total,'time units',485,291,12.5,C.mid);
  label(g,'Illustration',653,312,11.6,C.mid,400,'end');
 }
 function draw(t){
   const T=+length.value,k=+rate.value,threshold=1e-8;
   const times=[3,T].map(n=>Math.log(.5e-6*Q(n)/threshold)/(2*k)),delay=times[1]-times[0];
   e.entries.forEach(({v,name,value,curve,cross,dot},i)=>{
     const u=clamp((t-.25-i*3.42)/2.68),n=i?T:3,f=x=>Math.log10(.5e-6*Q(n))-2*k*x/Math.LN10;
     const last=Math.min(160,times[i]+Math.LN10/k),x=last*u;
     set(curve,{x1:X(0),x2:X(x),y1:Y(f(0)),y2:Y(f(x)),opacity:clamp(u*10)});
     set(dot,{cx:X(x),cy:Y(f(x)),opacity:clamp(u*10)*(1-ease((u-.9)/.1))});
     const seen=ease((x-times[i]+.01)/(last*.12));
     set(cross,{cx:X(times[i]),cy:y0,opacity:seen});
     set(v,{opacity:ease(u*4)});set(value,{opacity:seen});
     name.textContent='Length '+n;value.textContent=times[i].toFixed(2);
   });
   const c=ease((t-6.89)/1.40);
   set(e.band,{opacity:c*.48,x:X(times[0]),width:2.34*delay*c});
   set(e.total,{opacity:ease((t-7.64)/.76)});
   e.value.textContent=delay.toFixed(2);
   document.getElementById('horizon-val').value='T = '+T;
   document.getElementById('rate-val').value='κ = '+k.toFixed(2);
 }
 AF.run({id:'fig-times',starts:[0,3.45,6.8],rest:9.82,T:10.62,build,draw});
 for(const el of [length,rate])el.addEventListener('input',()=>{
   window.__frames['fig-times'](9.82);
   document.getElementById('read-delay').textContent='Predicted gap of '+e.value.textContent+' time units at length '+length.value+'.';
 });
})();

// The paper's figure 8c, b, d, in the order of the prediction.
(()=>{
 const {C,group,label,rect,line,mid}=KIT,{mk,set,note,caps,ease}=AF,panels=[],art=[],info=[
  ['8c','Reference rate','Endpoint rate','How much does the','endpoint matter?',
   'The trained rate is higher','in both examples.',
   'The reference rate is the smallest invisible variance divided by the number of states. At the learned endpoint, nonzero memory blocks can change the curvature.'],
  ['8b','Endpoint Hessian rate','Fitted decay rate','Can we predict the','observed decay?',
   'Both rates fall close to','the equality line.',
   'The horizontal coordinate comes from a Hessian eigenvalue at the learned endpoint. The vertical coordinate is a separate fit to the late-time trajectory.'],
  ['8d','Predicted delay','Observed delay','Does the timing','also agree?',
   'The prediction is low for','weak-1 and high for weak-2.',
   'The formula combines the rate with the sensitivity ratio. The two points are examples at finite thresholds. Their deviations illustrate the difference between an asymptotic law and an exact step count.']
 ];
 function build(g,svg){
  const images=[...svg.querySelectorAll('image')];
  line(g,379,15,379,343);
  note(caps(g,'TWO SOURCE POOLS',402,28,C.mid,'start'),'Weak-1 and weak-2','The initial network is identical in both runs. The two sets of Gaussian shifts have different weak directions. Each dot represents one set.','Appendix E.5');
  info.forEach(([panel,x,y,h1,h2,n1,n2,help],i)=>{
   const v=group(g);panels.push(v);art.push(images[i]);
   label(v,h1,402,62,18,C.ink,700);label(v,h2,402,85,18,C.ink,700);
   caps(v,'HORIZONTAL',402,118,C.mid,'start');label(v,x,402,141,14.5,C.ink,600);
   caps(v,'VERTICAL',402,172,C.mid,'start');label(v,y,402,195,14.5,C.ink,600);
   rect(v,398,210,266,65,C.bt,6);
   label(v,n1,409,235,14,C.blue,700);
   note(label(v,n2,409,256,14,C.blue,700),'How to read this comparison',help,'Paper Figure '+panel);
  });
  line(g,405,303,436,303,C.blue,1.7,{'stroke-dasharray':'5 3'});
  note(label(g,'Exact agreement',449,308,13,C.blue,600),'The diagonal','The dashed line is y = x. A point above the diagonal has a larger vertical value than its horizontal value.','Paper Figure 8');
  label(g,'One point per source pool',402,337,12.5,C.mid,500);
 }
 function draw(t){
   const a=ease((t-3.42)/.57),b=ease((t-6.96)/.57);
   panels.forEach((p,i)=>{const u=[1-a,a-b,b][i];set(p,{opacity:Math.max(0,2*u-1)});set(art[i],{opacity:u*Math.min(1,t/.4,(11.21-t)/.6)});});
 }
 AF.run({id:'fig-check',starts:[0,3.37,6.91],rest:10.41,T:11.21,build,draw});
})();

/* d = 2, k = n = 2, rho = 1. Include the reset in the five sources per label.
   The two columns of G are sqrt(2)(cos(a/2), +/- sin(a/2)). */
(() => {
  const {mk, set, txt, caps, rgb, note, ease} = AF, P = PAL;
  const amber = rgb(P.AMB), green = rgb(P.GRN), red = rgb(P.RED), grid = rgb(P.KNOWN);
  const id = 'fig-conditioning', cx = 163, cy = 158, R = 112, a0 = Math.acos(.9);
  const X = t => 397 + t * 10, Y = y => 288 - 83 * y;
  const e = {}, slider = document.getElementById('frame-angle'), out = document.getElementById('frame-value');
  let inspectAngle = null;
  const text = (g, str, x, y, size=12.5, fill=P.INK, weight=400, anchor='start') =>
    txt(g, str, {x, y, fill, 'font-weight':weight, 'font-size':size, 'text-anchor':anchor, style:'font-variant-numeric:tabular-nums'});
  const line = (g,x1,y1,x2,y2,stroke=grid,width=1,extra={}) =>
    mk(g,'line',{x1,y1,x2,y2,stroke,'stroke-width':width,...extra});
  const modeCurve = (rate, last=25) => Array.from({length:101}, (_,i) => {
    const u = last*i/100;
    return (i?'L':'M') + X(u).toFixed(2) + ' ' + Y(Math.exp(-rate*u)).toFixed(2);
  }).join('');
  const fmt = v => v.toFixed(v < .01 ? 4 : v < .1 && Math.abs(v*100-Math.round(v*100))>.0001 ? 3 : 2);
  function build(g) {
    note(caps(g,'DECODER-INVISIBLE PLANE',cx,24,P.MID),
      'Two hidden coordinates','The decoder ignores this plane. Each task state gets the same four shifts, arranged in two opposite pairs. The unshifted state sits at the centre. Every shift has length √2, so turning the pairs leaves the total energy unchanged.','Illustration of Equation 7');
    mk(g,'circle',{cx,cy,r:R,fill:'none',stroke:P.SOFT,'stroke-width':1.15,'stroke-dasharray':'4 4'});
    e.ellipse = mk(g,'ellipse',{cx,cy,fill:rgb(P.AMB_T),stroke:amber,'stroke-width':1.25});
    line(g,cx-R-18,cy,cx+R+18,cy,'#b9b9b9');
    line(g,cx,cy-R-9,cx,cy+R+9,'#b9b9b9');
    e.spokes = [-1,1].map(() => line(g,cx,cy,cx,cy,amber,1.8));
    e.arc = mk(g,'path',{fill:'none',stroke:amber,'stroke-width':1.6});
    e.dots = Array.from({length:4}, () => mk(g,'circle',{r:5.5,fill:amber,stroke:'white','stroke-width':1.5}));
    mk(g,'circle',{cx,cy,r:4.5,fill:P.INK,stroke:'white','stroke-width':1.2});
    mk(g,'circle',{cx:56,cy:296,r:4,fill:P.INK});
    text(g,'Reset',68,300);
    mk(g,'circle',{cx:138,cy:296,r:4.5,fill:amber});
    text(g,'Equal-length shifts',150,300);
    e.ellipseKey = mk(g,'g');
    mk(e.ellipseKey,'ellipse',{cx:56,cy:321,rx:8,ry:4.5,fill:rgb(P.AMB_T),stroke:amber});
    note(text(e.ellipseKey,'Spread around the reset',73,325),
      'Reading the ellipse','Its horizontal and vertical radii are the standard deviations of the five points along the two axes. Each variance averages the squared displacements of all five sources, including the reset.','Equation 14');
    line(g,326,17,326,333);
    e.bars = mk(g,'g');
    note(caps(e.bars,'VARIANCE ALONG EACH AXIS',350,24,P.MID,'start'),
      'Fixed variance budget','The pairs make the cross term vanish, so the two variances are the covariance eigenvalues. Their sum stays at 1.60. The smaller eigenvalue reaches its maximum of 0.80 when the two are equal.','Equations 14–16 and Section 6');
    e.rows = ['Horizontal','Vertical'].map((name,i) => {
      const y = 54+i*29;
      text(e.bars,name,350,y,13);
      mk(e.bars,'rect',{x:439,y:y-10,width:155,height:10,rx:3,fill:rgb(P.GREY)});
      return {bar:mk(e.bars,'rect',{x:439,y:y-10,width:0,height:10,rx:3,fill:amber}),
        value:text(e.bars,'',657,y,14,amber,700,'end')};
    });
    e.rateGroup = mk(g,'g');
    line(e.rateGroup,350,100,658,100);
    note(text(e.rateGroup,'Slowest local B rate',350,124,13,P.INK,600),
      'Leakage into the visible state','The block B maps hidden memory back into the decoded state. At the reference solution the weakest local decay rate equals the smaller variance divided by the number of task states, here two.','Theorem 5.1 and Equation 16');
    e.rate = text(e.rateGroup,'',657,124,15,P.INK,700,'end');
    note(text(e.rateGroup,'Time to reach 1/e of the amplitude',350,148,13),
      'Local decay time','The linearised amplitude with rate κ is exp(−κt) times its initial value. At time 1/κ about 37% remains. This time describes a parameter mode. The delay in prediction also depends on how strongly rollouts detect it.','Equation 16 and Corollary 4.1');
    e.duration = text(e.rateGroup,'',657,148,15,P.INK,700,'end');
    e.plot = mk(g,'g');
    caps(e.plot,'MODE AMPLITUDE',350,183,P.MID,'start');
    e.legend = mk(e.plot,'g');
    line(e.legend,495,179,515,179,red,1.9,{'stroke-dasharray':'4 3'});
    text(e.legend,'Initial',521,183,11.5,red,600);
    line(e.legend,574,179,594,179,green,2.4);
    text(e.legend,'Adjusted',600,183,11.5,green,600);
    [0,1/Math.E,1].forEach((level,i)=>{
      text(e.plot,['0','1/e','1'][i],387,Y(level)+4,11.5,P.MID,500,'end');
      line(e.plot,X(0),Y(level),X(25),Y(level),i===1?'#a4a4a4':grid,1,{'stroke-dasharray':i===1?'3 3':'none'});
    });
    line(e.plot,X(0),Y(0),X(0),Y(1),'#b9b9b9');
    for(let t=0;t<=25;t+=5)text(e.plot,String(t),X(t),306,11.5,P.MID,500,'middle');
    text(e.plot,'Gradient flow time',522,329,12,P.MID,500,'middle');
    e.base = mk(e.plot,'path',{d:modeCurve(.04),fill:'none',stroke:red,'stroke-width':1.9,'stroke-dasharray':'4 3'});
    e.curve = mk(e.plot,'path',{fill:'none',stroke:green,'stroke-width':2.4});
    e.drop = line(e.plot,0,Y(1/Math.E),0,Y(0),green,1.2,{'stroke-dasharray':'3 2'});
    e.marker = mk(e.plot,'circle',{cy:Y(1/Math.E),r:4.3,fill:green,stroke:'white','stroke-width':1.1});
  }
  function draw(t) {
    const E=(a,b)=>ease((t-a)/(b-a)), rotate = E(7.66,9.81);
    const a = inspectAngle === null ? a0 + rotate*(Math.PI/2-a0) : inspectAngle;
    const x=R*Math.cos(a/2), y=R*Math.sin(a/2);
    const mu = [.8*(1+Math.cos(a)),.8*(1-Math.cos(a))], rate=mu[1]/2, duration=1/rate;
    const compare = inspectAngle === null ? E(7.28,7.66) : 1;
    if (slider && out) {
      const deg = +(a*180/Math.PI).toFixed(2);
      if (+slider.value!==deg) slider.value=String(deg);
      if (out.value!==deg+'°') out.value=deg+'°';
    }
    set(e.ellipse,{rx:Math.sqrt(.8)*x,ry:Math.sqrt(.8)*y,opacity:E(1.75,2.35)});
    set(e.ellipseKey,{opacity:E(1.75,2.35)});
    e.spokes.forEach((s,i)=>{
      const u=E(.34+.54*i,1.08+.54*i),dy=(i?y:-y)*u;
      set(s,{x1:cx-x*u,x2:cx+x*u,y1:cy-dy,y2:cy+dy,opacity:u});
      [1,-1].forEach((v,j)=>set(e.dots[i*2+j],{cx:cx+v*x*u,cy:cy+v*dy,opacity:u}));
    });
    const arcR = 36, dx=arcR*x/R, dy=arcR*y/R;
    set(e.arc,{d:'M'+(cx+dx)+' '+(cy-dy)+'A36 36 0 0 1 '+(cx+dx)+' '+(cy+dy),opacity:E(1.5,1.93)});
    set(e.bars,{opacity:E(1.9,2.42)});
    e.rows.forEach((row,i)=>{
      const u=E(2.1+.16*i,2.92+.16*i);
      set(row.bar,{width:155*mu[i]/1.6*u});
      set(row.value,{opacity:u});
      row.value.textContent=fmt(mu[i]);
    });
    set(e.rateGroup,{opacity:E(3.54,4.03)});
    e.rate.textContent=fmt(rate);
    e.duration.textContent=duration.toFixed(1);
    set(e.plot,{opacity:E(4.23,4.73)});
    set(e.legend,{opacity:compare});
    set(e.base,{opacity:compare});
    const progress=E(4.6,6.38), tint=rgb(AF.mix(P.RED,P.GRN,compare));
    set(e.curve,{d:modeCurve(rate,25*progress), stroke:tint});
    const visible=duration <= 25.00001 ? E(6.22,6.72) : 0;
    set(e.marker,{cx:X(Math.min(25,duration)),opacity:visible,fill:tint});
    set(e.drop,{x1:X(Math.min(25,duration)),x2:X(Math.min(25,duration)),opacity:visible,stroke:tint});
  }
  AF.run({id, starts:[0,3.35,7.1], rest:10.60, T:11.40,build,draw});
  if(!slider || !out)return;
  const fig=slider.closest('figure'),play=fig.querySelector('.anim-play'),steps=[...fig.querySelectorAll('.anim-step')];
  const caption=fig.querySelector('.anim-cap p:last-child'), original=caption.innerHTML;
  const restore=()=>{
    if(inspectAngle===null)return;
    inspectAngle=null;
    slider.removeAttribute('aria-valuetext');
    caption.innerHTML=original;
  };
  out.setAttribute('aria-live','off');
  steps.forEach(btn=>btn.addEventListener('click',restore,true));
  play.addEventListener('click',()=>{
    if(inspectAngle!==null && play.getAttribute('aria-label')==='Pause') steps[0].click();
  });
  slider.addEventListener('input',()=>{
    const deg=+slider.value;
    inspectAngle=deg*Math.PI/180;
    window.__frames[id](10.6);
    const rate=.4*(1-Math.cos(inspectAngle)), duration=(1/rate).toFixed(1);
    const desc=deg===90?'The variances are equal. This arrangement maximises the slower rate.':
      deg<25.84?'The shifts nearly coincide in pairs. The weak mode takes longer to decay than the initial example.':
      deg===25.84?'The two curves coincide to plotting precision.':'The vertical spread grows as the two directions move apart. The weaker mode now decays faster.';
    caption.replaceChildren(Object.assign(document.createElement('strong'),{textContent:'At '+deg+'°.'}),
      document.createTextNode(' '+desc+' The amplitude falls to 1/e in '+duration+' time units.'));
    slider.setAttribute('aria-valuetext',deg+' degrees. Slowest local rate '+fmt(rate)+'. Time to one over e is '+duration+'.');
  });
})();

// Figure 3 from the manuscript. Both exact delay labels come from the text of Section 6.
(() => {
  const {mk,txt,note,set,caps,ease}=AF;
  const {MID,INK}=PAL,src='Section 6, Figure 3 and Appendix E.2';
  const label=(g,s,x,y,size=13,fill=INK,weight=500)=>
    txt(g,s,{x,y,fill,'font-size':size,'font-weight':weight});
  let spot,threshold,matched,frame,mvalue,fvalue;
  function build(g){
    // The embedded 1440 × 960 plot fills (8,17,444,296).
    spot=KIT.spot(mk(g,'g',{transform:'translate(8 17)'}),444,296);
    KIT.hot(g,9,37,43,235,'Median grokking delay','For each pair of horizons, the delay is the time to reach the error target at length 50 minus the time to reach it at length 3. The lines report medians across paired seeds. Shading spans the middle half of the runs.',src);
    KIT.hot(g,57,277,377,31,'Error threshold','Moving right tightens the target. We measure errors starting from the ordinary reset states, with no hidden-state perturbations at evaluation.',src);
    KIT.hot(g,62,29,151,45,'Three source pools','Orange uses Gaussian directions. Blue rescales those directions to match the total perturbation energy of the green tight frame. Only the green design distributes energy equally in all invisible directions.',src);
    mk(g,'path',{d:'M461 20V308',stroke:'#dce0e5'});
    note(caps(g,'64 PAIRED SEEDS',478,36,MID,'start'),'A controlled comparison','All three methods start with the same recurrent weights within each seed. Training uses full-batch gradient descent on the same modular addition task with three actions per sequence.',src);
    label(g,'Median delay',478,62,17,INK,700);
    threshold=mk(g,'g');
    label(threshold,'Error threshold 10⁻⁶',478,88,13,MID,600);
    mk(threshold,'path',{d:'M478 103H661',stroke:'#dce0e5'});
    function row(y,colour,title,value,body){
      const group=mk(g,'g');
      mk(group,'path',{d:'M480 '+(y-10)+'v60',stroke:colour,'stroke-width':2.8});
      note(label(group,title,491,y,12.4,INK,650),title,body,src);
      const n=mk(group,'g');
      label(n,value,491,y+36,25,colour,700);
      const dx=value.length>4?80:59;
      label(n,'steps',491+dx,y+36,13.2,colour,600);
      return [group,n];
    }
    [matched,mvalue]=row(135,'#1f77b4','Energy-matched Gaussian','346.5','The same Gaussian directions are rescaled together. This changes total energy while preserving the ratio between the strongest and weakest directions.');
    [frame,fvalue]=row(228,'#237c31','Tight frame','1.46','Four deterministic directions in three invisible dimensions give equal variance in every direction. All three designs use the same number of sources and the same perturbation scale.');
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    const axis=E(.35,1.06),sweep=E(1.25,2.82),match=E(3.6,5),tight=E(6.96,8.38),release=E(9.16,10.08);
    const x=47*axis+330*sweep-42*match;
    const y=247*axis-100*match+79*tight;
    const width=444-47*axis-330*sweep+42*match;
    const height=296-247*axis+7*match;
    spot([x,y,width,height],.79*axis*(1-release));
    set(threshold,{opacity:E(2.08,2.65)});
    set(matched,{opacity:E(3.58,4.15)});
    set(mvalue,{opacity:E(4.94,5.56)});
    set(frame,{opacity:E(6.88,7.45)});
    set(fvalue,{opacity:E(8.38,8.99)});
  }
  AF.run({id:'fig-design',starts:[0,3.32,6.65],rest:10.45,T:11.25,build,draw});
})();

// Table 1. Each bar reproduces one reported table entry, and the time columns share a scale.
(() => {
  const {mk,txt,note,set,caps,ease,rgb}=AF;
  const {MID,INK}=PAL,green=rgb(PAL.GRN),src='Appendix E.6, Table 1';
  const rows=[
    {name:'Gaussian',label:['Gaussian'],values:[46,1184.7,1104.7],colour:'#757f8b',
      body:'Independent Gaussian entries determine the perturbation directions. Each direction supplies both a positive and a negative perturbation to each initial state.'},
    {name:'Energy-matched Gaussian',label:['Energy-matched','Gaussian'],values:[48,1123.8,1043.8],colour:'#535c65',
      body:'This baseline rescales the Gaussian matrix to match the total perturbation energy of the tight frame. Rescaling leaves its directional imbalance unchanged.'},
    {name:'Tight frame',label:['Tight frame'],values:[64,213.4,133.4],colour:green,
      body:'The tight frame distributes perturbation energy equally in three decoder-invisible dimensions. The linear theory motivates this construction. These results come from a nonlinear model.'}
  ];
  const metrics=[
    {name:'Success',label:'Runs reaching target',detail:'out of 64',max:64,body:'A success reaches the length-50 error threshold and stays below it at all later recorded checkpoints in the experiment.'},
    {name:'Generalisation time',label:'Time to length 50',detail:'restricted mean steps',max:1184.7,body:'We average the steps to the length-50 target across all seeds, counting 2,500 steps for each run that misses the target within the observation window.'},
    {name:'Grokking delay',label:'Delay',detail:'restricted mean steps',max:1184.7,body:'Subtract the time to reach the threshold at length 3 from the time to reach it at length 50. The reported restricted mean includes runs that missed the target.'}
  ];
  const cols=[];
  function label(g,s,x,y,size=13,fill=INK,weight=500,anchor='middle'){
    return txt(g,s,{x,y,'text-anchor':anchor,fill,'font-size':size,'font-weight':weight,style:'font-variant-numeric:tabular-nums'});
  }
  function build(g){
    note(caps(g,'NONLINEAR TANH RNN',20,24,MID,'start'),'Nonlinear recurrent model','The model applies the hyperbolic tangent to the hidden state after each action-dependent matrix multiplication. The training length is three and we test on sequences of fifty actions.',src);
    note(label(g,'Length 50  ·  Error threshold 10⁻⁴',656,24,12.4,MID,600,'end'),'Long-horizon evaluation','We use 1,024 randomly sampled action sequences per seed for length 50. Within each seed, the three methods share their initial weights and evaluation sequences.',src);
    mk(g,'path',{d:'M20 38H660M20 96H660M20 160H660M20 224H660M20 288H660',stroke:rgb(PAL.KNOWN),fill:'none'});
    label(g,'Augmentation',20,72,13.2,INK,700,'start');
    rows.forEach((r,i)=>{
      const y=132+i*64;
      const name=mk(g,'g');
      r.label.forEach((s,j)=>label(name,s,20,y+(j-(r.label.length-1)/2)*16,13.1,i===2?green:INK,650,'start'));
      note(name,r.name,r.body,src);
    });
    metrics.forEach((metric,j)=>{
      const x=235+169*j;
      const col=mk(g,'g');
      note(label(col,metric.label,x,65,13.4,INK,700),metric.name,metric.body,src);
      label(col,metric.detail,x,83,11.9,MID);
      const records=[];
      rows.forEach((r,i)=>{
        const y=132+i*64,value=r.values[j],text=j===0?value+'/64':value.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
        const length=138*value/metric.max;
        const group=mk(col,'g');
        mk(group,'rect',{x:x-69,y:y+4,rx:3,width:138,height:8,fill:rgb(PAL.GREY)});
        const bar=mk(group,'rect',{x:x-69,y:y+4,rx:3,width:length,height:8,fill:r.colour});
        const number=label(group,text,x,y-5,16.2,i===2?green:INK,700);
        const observation=j===0?value+' of 64 paired runs reached the length-50 threshold.':
          'The restricted mean '+(j===1?'generalisation time':'delay')+' was '+text+' gradient-descent steps.';
        note(group,r.name+' · '+metric.name,observation+' '+(j===0?'Runs that missed it stay in the denominator.':'The calculation caps unreached times at 2,500 steps.'),src);
        records.push({group,number,bar,length});
      });
      cols.push({col,records});
    });
    label(g,'Unreached times count as 2,500 steps.',20,313,12,MID,500,'start');
    label(g,'Time and delay share one scale.',659,313,12,MID,500,'end');
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    cols.forEach(({col,records},j)=>{
      const start=.35+3.35*j;
      set(col,{opacity:E(start,start+.38)});
      records.forEach(({group,number,bar,length},i)=>{
        const at=start+.34+i*.64;
        set(group,{opacity:E(at,at+.23)});
        set(bar,{width:length*E(at,at+.58)});
        set(number,{opacity:E(at+.33,at+.62)});
      });
    });
  }
  AF.run({id:'fig-nonlinear',starts:[0,3.35,6.7],rest:10.05,T:10.85,build,draw});
})();
