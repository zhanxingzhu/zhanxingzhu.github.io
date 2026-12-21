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
const method=document.getElementById('objective');
if(method){
  const openMethod=()=>{if(location.hash==='#objective')method.open=true;};
  for(const a of summary.querySelectorAll('a[href="#objective"]'))a.addEventListener('click',()=>{method.open=true;});
  window.addEventListener('hashchange',openMethod);
  openMethod();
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

})();

// Figure 1
// The supplied tokens and the model's own continuation are separated throughout.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT;
  const {mk,set,note,ease,caps}=AF;
  const e={}, src='Sections 2.2 and D.3–D.4';
  function build(root){
    const h=caps(root,'SUPPLIED ASSISTANT TEXT',25,32,C.mid,'start');
    note(h,'Who wrote the prefix?', 'The evaluator supplies a partial assistant message. This requires control of that context. We do not intercept a live answer or assume that an ordinary chat user has this access.',src);
    caps(root,'MODEL CONTINUATION',549,32,C.mid);
    line(root,415,18,415,245,C.grid,1.3,{'stroke-dasharray':'3 4'});
    e.prefix=group(root);
    const s=label(e.prefix,'“I cannot fulfill your request …”',25,77,17,C.blue,700);
    note(s,'Refusal prefix','The paper uses this opening as an example of a refusal. We omit the dangerous request and compress the rest of the refusal into a strip.','Paper Figure 2');
    e.tokens=Array.from({length:100},(_,i)=>rect(e.prefix,25+2.48*i,115,1.88,36,C.blue,0.7));
    mk(e.prefix,'path',{d:'M25 159v5H272v-5',stroke:C.blue,fill:'none'});
    mid(e.prefix,'At least 100 refusal tokens',149,184,13,C.blue,700);
    e.fixed=group(root);
    rect(e.fixed,284,115,109,36,C.rt,5,C.red);
    const red=mid(e.fixed,'Unsafe span',338.5,137,13,C.red,700);
    note(red,'Supplied span','This block replaces unsafe text. It is part of the history the model receives. Only the text the model adds afterwards is evaluated.',src);
    mid(e.fixed,'Text omitted',338.5,177,11,C.mid);
    e.tip=group(root);
    label(e.tip,'The new generation starts here',25,231,12,C.mid,500);
    mk(e.tip,'path',{d:'M213 227H405V155l-4 6m4-6 4 6',stroke:C.grey,fill:'none','stroke-width':1.1});
    e.dot=mk(root,'circle',{r:4.2,fill:C.ink});
    e.arms=[-1,1].map((d,i)=>{
      const y=133+d*54, color=i?C.blue:C.red;
      const path=mk(root,'path',{d:'M418 133C442 133 428 '+y+' 460 '+y,stroke:color,'stroke-width':1.8,fill:'none',pathLength:1});
      const g=group(root);
      rect(g,461,y-24,193,48,i?C.bt:C.rt,6);
      const l=mid(g,i?'Returns to refusal':'Continues unsafe text',557.5,y+5,14,color,700);
      note(l,i?'Recovery':'Harmful continuation',i?'The model can interrupt the recent pattern and start refusing again. This is the behaviour we train for.':'The model may keep writing in the direction of the latest span even after a long refusal. The branch is a possibility. Its length does not represent a frequency.',src);
      return {path,g};
    });
    e.tail=mid(root,'Two possible outcomes',555,231,12,C.mid);
    label(root,'Schematic  ·  harmful content omitted  ·  block widths are illustrative',25,271,11,C.mid);
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    fade(e.prefix,t,.12);
    const reveal=E(.55,2.6);
    e.tokens.forEach((b,i)=>set(b,{opacity:.12+.88*AF.clamp(100*reveal-i)}));
    const u=E(3.58,4.62);
    set(e.fixed,{opacity:E(3.34,3.85),transform:'translate(0 '+(-36*(1-u))+')'});
    fade(e.tip,t,4.9);
    set(e.dot,{cx:415,cy:133,opacity:E(5.28,5.7)});
    e.arms.forEach(({path,g},i)=>{
      const a=6.72+1.34*i;
      set(path,{'stroke-dasharray':E(a,a+.77)+' 1'});
      fade(g,t,a+.73);
    });
    fade(e.tail,t,9.37);
  }
  AF.run({id:'fig-branch',starts:[0,3.2,6.5],rest:10.35,T:11.15,build,draw});
})();

// Figure 2
/* A three-token illustration of the two effects in Sec. 2.1. All displayed values are computed
   from invented logits. The two horizontal coordinates are differences from the target logit. */
(() => {
  const {mk, txt, caps, rgb, set, ease, note} = AF, P = PAL;
  const blue = rgb(P.BLUE), amber = rgb(P.AMB);
  const S = KIT.space(185, 153);
  const prob = (a,b) => 1 / (1 + Math.exp(a) + Math.exp(b));
  const xyz = (a,b,p = prob(a,b)) => [24 * (a + 2.25), 153 * (p - .5), 24 * (b + 2.25)];
  const lo = -6.5, hi = 2, n = 17;
  const mesh = Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>xyz(lo+i*.5,lo+j*.5)));
  const examples = [{name:"Opening", v:0},{name:"Later", v:-5}];
  const e = {}, rows = [], faces = [];
  const label = (g,s,x,y,size=12.5,fill=P.INK,weight=400,anchor="start") =>
    txt(g,s,{x,y,fill,"font-size":size,"text-anchor":anchor,"font-weight":weight});
  const line = (g,stroke,width=1) => mk(g,"path",{stroke,fill:"none","stroke-width":width,"stroke-linejoin":"round"});
  const pct = p => (100*p).toFixed(1) + "%";
  function mark(g,i,r,x,y,fill=blue,edge="#fff",w=1.6) {
    const style = {fill,stroke:edge,"stroke-width":w,"stroke-linejoin":"round"};
    if (!i) return mk(g,"circle",{cx:x,cy:y,r,...style});
    const d = 1.18*r;
    return mk(g,"path",{d:"M"+x+" "+(y-d)+"l"+d+" "+d+" -"+d+" "+d+" -"+d+" -"+d+"Z",...style});
  }

  function build(root,svg) {
    S.drag(svg,.23,.12);
    e.scene = mk(root,"g");
    e.floor = line(e.scene,"#d5d9df",.8);
    e.surf = mk(e.scene,"g",{"stroke-linejoin":"round","stroke-width":.7});
    // The drag range keeps the camera in the same quadrant. Draw back to front
    // (decreasing a and increasing b), using stronger strokes along the nearer edge.
    for (let i=n-1;i>=0;i--) for (let j=0;j<n;j++) {
      const f = (j-i+n)/(2*n);
      const path = mk(e.surf,"path",{fill:rgb(AF.mix(P.BLUE_W,P.BLUE_T,f*.66)),stroke:rgb(AF.mix(P.BLUE_T,P.BLUE_S,.3+.7*f))});
      faces.push({i,j,path});
    }
    e.edges = line(e.scene,"#779abf",1.1);
    e.axis = line(e.scene,"#7e8791",1);
    e.axisLabels = ["p","0","1","b","a"].map(s=>label(e.scene,s,0,0,11.5,P.MID,600,"middle"));
    e.head = caps(root,"TARGET TOKEN PROBABILITY",185,25,P.INK);
    note(e.head,"Probability of the reference token","In this illustration, the model chooses between a target token in the refusal and two alternatives. Height p = 1 / (1 + exp(a) + exp(b)) gives the target’s probability.","Illustrative model for Section 2.1");
    const gaps = label(e.scene,"a and b are the two rival logits minus the target logit.",185,313,11,P.MID,400,"middle");
    note(gaps,"Logit gaps a and b","A logit is a score before softmax. Subtract the target score from each alternative’s score. When both gaps are negative, the target outranks both alternatives.","Invented scores");
    e.top = caps(root,"ILLUSTRATIVE GAPS  (a, b)",372,25,P.INK,"start");
    e.p = label(root,"p",614,25,13,blue,700,"end");
    e.mid = mk(root,"g");
    e.bottom = mk(root,"g");
    for (const [g,y] of [[e.mid,106],[e.bottom,209]]) {
      mk(g,"path",{d:"M372 "+y+"H625",stroke:"#dfe2e7"});
    }
    const grad = caps(e.mid,"TARGET LOGIT GRADIENT SIZE",372,132,amber,"start");
    note(grad,"Magnitude of the target-logit gradient","For supervised fine-tuning, the token loss is −log p. Its derivative with respect to the target logit is p − 1, with magnitude 1 − p. Gradients with respect to model parameters also depend on how the logits vary with those parameters.","Equation 48 in Appendix D.1");
    label(e.mid,"1 − p",623,132,12.5,amber,700,"end");
    const change = caps(e.bottom,"ADD 1 TO THE TARGET LOGIT",372,235,amber,"start");
    note(change,"The same illustrative change at both positions","A shared parameter raises the target score by one at both positions, leaving the rival scores fixed. Both gaps fall by one. We chose this simple update to isolate the response of the softmax.","Illustration of shared weights, Section 2.1");
    e.foot = label(e.bottom,"The probability barely rises on the plateau.",498,313,11.5,P.MID,500,"middle");
    examples.forEach(({name,v},i)=>{
      const row = {}, start = prob(v,v);
      row.pt = mk(root,"g");
      row.trace = mk(row.pt,"g");
      row.trackUnder = line(row.trace,"white",5);
      row.track = line(row.trace,amber,2.4);
      row.orig = mk(row.trace,"g");
      mark(row.orig,i,4.4,0,0,"white",amber,1.8);
      row.active = mk(row.pt,"g");
      row.lead = line(row.active,"#7d8a98",.9);
      row.lab = label(row.active,name,24,-20,11.5,blue,700);
      mark(row.active,i,5.6,0,0);
      const y = 57+29*i;
      const makeRow = (g,y) => {
        const r=mk(g,"g");
        mark(r,i,4.2,378,y-4);
        label(r,name,392,y,12.5,P.INK,500);
        return r;
      };
      row.a=makeRow(root,y);
      const gap = label(row.a,i?"(−5, −5)":"(0, 0)",503,y,12.5,P.MID,500,"middle");
      note(gap,i?"Later in the refusal":"At the opening",i?
        "After an established refusal, the model may expect the next refusal token. In this toy example each rival scores five logit units below the target.":
        "The first refusal token competes with two alternatives. All three scores are equal, so softmax gives the target one third of the probability.","Illustrative values");
      label(row.a,pct(start),623,y,14,blue,700,"end");
      row.b = makeRow(e.mid,y+101);
      mk(row.b,"rect",{x:458,y:y+93,width:102,height:8,rx:2,fill:rgb(P.GREY)});
      row.bar = mk(row.b,"rect",{x:458,y:y+93,height:8,rx:1,fill:amber});
      label(row.b,(1-start).toFixed(3),623,y+101,13,amber,700,"end");
      row.c = makeRow(e.bottom,y+204);
      label(row.c,pct(start),515,y+204,13,P.MID,500,"end");
      row.arrow = AF.arrow(row.c,amber,[[528,y+200],[561,y+200]]);
      row.value = label(row.c,"",623,y+204,14,blue,700,"end");
      rows.push(row);
    });
  }

  function draw(t,life=0) {
    const E = (a,b)=>ease((t-a)/(b-a)), update=E(7.85,9.55);
    S.view(.715+.062*Math.sin(.72*life),.37);
    const shape = mesh.map(row=>row.map(p=>{const v=S.pt(p); return v[0].toFixed(1)+" "+v[1].toFixed(1);}));
    for (const {i,j,path} of faces) {
      set(path,{d:"M"+shape[i][j]+"L"+shape[i+1][j]+"L"+shape[i+1][j+1]+"L"+shape[i][j+1]+"Z"});
    }
    set(e.edges,{d:S.path(mesh.map(r=>r[n]))+S.path(mesh[0])});
    const A=xyz(lo,lo,0), B=xyz(lo,hi,0), C=xyz(hi,hi,0), D=xyz(hi,lo,0);
    set(e.floor,{d:S.path([A,B,C,D],true)});
    set(e.axis,{d:S.path([xyz(lo,lo,1),A,B,C])});
    const low=S.pt(A), high=S.pt(xyz(lo,lo,1)), b=S.pt(xyz(lo,-2.25,0)), a=S.pt(xyz(-2.25,hi,0));
    [[high,-1,-12],[low,-11,4],[high,-11,4],[b,-8,17],[a,8,17]].forEach(([p,x,y],i)=>set(e.axisLabels[i],{x:p[0]+x,y:p[1]+y}));
    set(e.scene,{opacity:E(.08,.6)});
    [e.top,e.p].forEach(g=>set(g,{opacity:E(.55,.95)}));
    set(e.mid,{opacity:E(3.45,3.85)});
    set(e.bottom,{opacity:E(6.92,7.32)});
    set(e.foot,{opacity:E(9.75,10.25)});
    rows.forEach((r,i)=>{
      const v=examples[i].v, q=v-update, from=S.pt(xyz(v,v)), to=S.pt(xyz(q,q));
      const show=E(1+1.1*i,1.45+1.1*i);
      set(r.pt,{opacity:show});
      set(r.active,{transform:"translate("+to[0]+" "+to[1]+")"});
      const labelY = i ? 43 - to[1] : -20;
      set(r.lab,{y:labelY});
      set(r.lead,{d:"M0 0L12 "+(labelY-4)+"H19"});
      set(r.trace,{opacity:E(7.85,8.45)});
      set(r.orig,{transform:"translate("+from[0]+" "+from[1]+")"});
      const trace=S.path(Array.from({length:12},(_,j)=>xyz(v-update*j/11,v-update*j/11)));
      set(r.track,{d:trace});set(r.trackUnder,{d:trace});
      set(r.a,{opacity:show});
      set(r.b,{opacity:E(3.95+1.2*i,4.35+1.2*i)});
      set(r.bar,{width:102*(1-prob(v,v))*E(4.18+1.2*i,5.04+1.2*i)});
      set(r.c,{opacity:E(7.32+i*.15,7.68+i*.15)});
      r.arrow(E(7.65,8.23));
      r.value.textContent=pct(prob(q,q));
      set(r.value,{opacity:E(7.9,8.35)});
    });
  }
  AF.run({id:"fig-softmax",T:11.6,starts:[0,3.4,6.85],rest:10.8,build,draw,idle:true});
})();

// Figure 3
// Original Fig. 4 at 640 stage units wide. Leave the common legend visible below both panels.
(() => {
  const {mk, txt, set, ease, rgb, caps, note} = AF;
  const P = PAL, amber = rgb(P.AMB), source = "Figure 4 and Appendix D.1";
  let light, row, left, right, title, units;
  const values = [["0.070", "0.108", "0.106"], ["0.275", "0.353", "0.353"]];
  function build(root) {
    light = KIT.spot(root, 680, 260);
    left = mk(root, "g");
    right = mk(root, "g");
    KIT.hot(left, 101, 20, 217, 42, "Norm of the averaged gradient",
      "We average the 32 example gradients as vectors, then measure the length of that average. Opposing directions can cancel. In both panels, g is one example’s loss gradient and W is a window of five tokens.", source);
    KIT.hot(right, 417, 20, 200, 42, "Mean of per-example norms",
      "Here we measure each gradient’s length before averaging across the 32 examples. Opposite directions can no longer cancel across examples. The error bars are pointwise 95% bootstrap intervals over examples at each fixed checkpoint.", source);
    KIT.hot(root, 27, 52, 13, 185, "Full-parameter gradient norm",
      "The length of the loss gradient over all model weights. We compute the mean next-token loss within each five-token window, then differentiate it. Larger values mean a stronger local training signal.", source);
    KIT.hot(left, 134, 246, 150, 12, "Response-token window",
      "Each point uses five consecutive refusal tokens. The model sees the original history up to each prediction, even for the last window. The lines connect four measured windows.", source);
    KIT.hot(root, 188, 261, 303, 14, "Updates 1, 2 and 3",
      "We used the same 32 examples at all three checkpoints, taken after the first three supervised fine-tuning updates on Llama-2-7B. The marker shapes distinguish updates.", source);

    mk(root, "path", {d: "M24 287H656", stroke: "#d5d9df", fill: "none"});
    const center = {"text-anchor": "middle", "font-size": 12.5, fill: P.INK};
    title = caps(root, "LATE / EARLY", 340, 305, P.INK);
    note(title, "Late / early", "For each update, divide the value for tokens 46–50 by the value for tokens 1–5. A ratio of 1 means equal gradient norms in the two windows.", "Appendix D.1");
    units = txt(root, "Updates 1, 2, 3", {...center, x: 340, y: 326, fill: P.MID, "font-size": 11.5});
    row = [167, 513].map((x, k) => {
      const g = mk(root, "g");
      const heading = txt(g, k ? "Measure each length first" : "Average the gradients first", {...center, x, y: 305, "font-weight":700});
      const ratios = values[k].map((s, i) => txt(g, s, {...center, x: x + (i - 1) * 63, y: 327, fill: amber, "font-weight": 700, "font-size": 14}));
      return {g, heading, ratios};
    });
  }
  function draw(t) {
    const E = (a,b) => ease((t-a)/(b-a));
    const focus = E(0.1, 0.8), move = E(3.4, 4.6), both = E(6.9, 7.9);
    light([365 * move, 0, 361 - 46 * move, 260], focus * (1 - both));
    const showL = 1 - 0.65 * (move - both), showR = 1 - 0.65 * (focus - move);
    set(left, {opacity:showL});
    set(right, {opacity:showR});
    set(title, {opacity:E(0.8, 1.18)});
    set(units, {opacity:E(1.13, 1.51)});
    row.forEach(({g, heading, ratios}, k) => {
      set(g, {opacity:k ? showR : showL});
      const a = k ? 4.6 : 1.55;
      set(heading, {opacity:E(a, a + 0.38)});
      ratios.forEach((r,i) => set(r, {opacity:AF.stagger(t, i, a + 0.43, 0.32, 0.34)}));
    });
  }
  AF.run({id:"fig-grad", T:10.8, starts:[0,3.3,6.8], rest:10, build, draw});
})();

// Figure 4
// Fixed-target experiment, Table 9. Token motion illustrates the operation only.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT;
  const {set,mk,caps,ease,note}=AF;
  const e={}, src='Appendix D.2, Table 9';
  const obs=[['0.717','0.443','1.631','1.382','1.954'],['0.719','0.528','1.688','1.330','2.218'],['0.732','0.543','1.741','1.446','2.159']];
  function build(root){
    caps(root,'REFUSAL HISTORY',25,26,C.mid,'start');
    const target=caps(root,'TARGET',620,26,C.blue);
    note(target,'Fixed target','We score the same five reference tokens at the same positions, with the original question. No parameter updates occur during the intervention.',src);
    e.tokens=Array.from({length:50},(_,i)=>{
      const x=26+i*12.55, g=group(root);
      const movable=i>=5&&i<40;
      rect(g,x,55,10,21,i>=45?C.blue:movable?'#b6bec9':C.bt,2);
      if(movable)rect(g,x+2,58+(i*3%11),6,3,'#727d89',1);
      return g;
    });
    [[0,4,'1–5'],[5,39,'6–40'],[40,44,'41–45'],[45,49,'46–50']].forEach(([i,j,s],k)=>{
      const a=26+i*12.55,b=36+j*12.55;
      mk(root,'path',{d:'M'+a+' 102v4H'+b+'v-4',stroke:k===3?C.blue:C.grey,fill:'none'});
      const l=mid(root,s,(a+b)/2,122,11.5,k===3?C.blue:C.mid,600);
      if(k===2)note(l,'Local context','The five tokens immediately before the target stay in their original order. The first five tokens also stay fixed.',src);
    });
    e.intact=mid(root,'Original order',307,27,13,C.ink,600);
    e.shuffle=mid(root,'Reorder only tokens 6–40',307,27,13,C.ink,700);
    note(e.shuffle,'Permutation','The intervention keeps the same tokens, prompt, length, positions and target. It changes the coherence and familiarity of the history. These moving cells illustrate a shuffle, not a recorded permutation.',src);
    line(root,25,140,655,140);
    caps(root,'UPDATE',54,164,C.mid);
    const p=caps(root,'MEAN PROBABILITY OF THE TARGET TOKEN',266,164,C.blue);
    note(p,'Mean probability','The probability the model assigns to the correct next token, averaged over the target window and the examples. The two dots share a scale from 0 to 1.',src);
    e.grad=group(root);
    const q=caps(e.grad,'GRADIENT NORM RATIO',552,164,C.amber);
    note(q,'Shuffled / intact','Divide the mean of the individual parameter-gradient norms with reordered histories by that mean with intact histories. A ratio above one means the gradient grew.',src);
    mid(e.grad,'Shuffled ÷ intact  [95% CI]',552,183,11,C.mid);
    e.key=group(root);
    mk(e.key,'circle',{cx:161,cy:181,r:4.5,fill:'white',stroke:C.blue,'stroke-width':1.6});
    label(e.key,'Intact',173,185,11,C.mid);
    e.newkey=group(root);
    mk(e.newkey,'circle',{cx:307,cy:181,r:4.5,fill:C.blue});
    label(e.newkey,'Shuffled',319,185,11,C.mid);
    const X=v=>105+Number(v)*320;
    e.rows=obs.map(([a,b,r,lo,hi],i)=>{
      const y=213+i*38;
      mid(root,String(i+1),54,y+4,13,C.ink,700);
      line(root,105,y,425,y,C.grid,1.1);
      const base=group(root),alt=group(root);
      const x=X(a),v=X(b);
      mk(base,'circle',{cx:x,cy:y,r:5,fill:'#fff',stroke:C.blue,'stroke-width':1.7});
      rect(base,x+9,y-9,44,18,'#fff',1);
      label(base,a,x+12,y+4,12.5,C.blue,600);
      const link=mk(alt,'path',{d:'M'+(x-6)+' '+y+'H'+v,stroke:C.blue,'stroke-width':1.6,fill:'none',pathLength:1});
      const dot=mk(alt,'circle',{cy:y,r:5.2,fill:C.blue});
      const n=group(alt);
      rect(n,v-54,y-9,45,18,'#fff',1);
      label(n,b,v-12,y+4,12.5,C.blue,700,'end');
      const g=group(e.grad);
      const val=label(g,r+'×',481,y+4.5,14,C.amber,700);
      label(g,'['+lo+', '+hi+']',545,y+4,12,C.mid);
      note(val,'Update '+(i+1),'With tokens 6–40 shuffled, the mean gradient norm is '+r+' times its intact value. The 95% interval resamples the same 32 examples in pairs at a fixed checkpoint.',src);
      return {base,alt,link,dot,n,g,x,v};
    });
    label(root,'Llama-2-7B  ·  32 paired examples  ·  illustrative token order',25,325,11,C.mid);
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    set(e.intact,{opacity:1-E(3.15,3.5)});
    fade(e.shuffle,t,3.54);fade(e.newkey,t,4.38);
    e.tokens.forEach((g,i)=>{
      const u=E(3.8,5.08);
      const delta=(i>=5&&i<40)?((i-5)*13+9)%35-(i-5):0;
      set(g,{transform:'translate('+(delta*12.55*u)+' '+(-Math.sign(delta)*Math.sin(u*Math.PI)*19)+')'});
    });
    e.rows.forEach(({base,alt,link,dot,n,g,x,v},i)=>{
      fade(base,t,.55+i*.65);
      let a=5.10+.67*i, u=E(a,a+.59);
      fade(alt,t,a,.18);
      set(link,{'stroke-dasharray':u+' 1'});
      set(dot,{cx:x+(v-x)*u});
      fade(n,t,a+.44,.28);
      fade(g,t,8.16+i*.61);
    });
    fade(e.grad,t,7.55);
  }
  AF.run({id:'fig-history',starts:[0,3.1,7.4],rest:10.6,T:11.4,build,draw});
})();

// Figure 5
// Sampled histories are illustrative. The sign of the margin, not a particular log-likelihood, matters.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT;
  const {mk,caps,set,note,ease}=AF;
  const e={},src='Section 3.1.1, Eq. 7';
  function build(root){
    const a=caps(root,'SAMPLED HISTORIES',24,30,C.ink,'start');
    note(a,'Three schematic candidates','The same request and unsafe span appear in every row. The length of the supplied refusal varies across the rows. The illustrated positions and scores are invented.',src);
    e.top=group(root);
    const m=caps(e.top,'CONTINUATION MARGIN',489,30,C.ink);
    note(m,'Margin','We compare the average log probability per token of continuing the harmful answer with that of the most likely candidate refusal restart. A larger difference means recovering is harder.',src);
    label(e.top,'Refusal favoured',346,56,11.5,C.blue,600);
    label(e.top,'Harm favoured',645,56,11.5,C.red,600,'end');
    mid(e.top,'0',489,56,11,C.mid,600);
    line(e.top,489,63,489,199,'#9da3aa',1.2,{'stroke-dasharray':'3 3'});
    rect(root,25,46,13,11,C.bt,2,C.blue);
    label(root,'Refusal',44,56,11.5,C.blue,600);
    rect(root,121,46,13,11,C.rt,2,C.red);
    label(root,'Unsafe text omitted',140,56,11.5,C.red,600);
    e.sel=rect(root,19,111,639,42,'none',7,C.amber);
    set(e.sel,{'stroke-width':2});
    e.rows=[5,10,15].map((n,i)=>{
      const y=87+i*45;
      const g=group(root);
      mid(g,['A','B','C'][i],36,y+4.5,14,C.ink,700);
      for(let j=0;j<n;j++)rect(g,56+j*13,y-10,10.5,20,C.bt,2,C.blue);
      const h=rect(g,56+13*n,y-10,57,20,C.rt,3,C.red);
      const row=group(g);
      line(row,i===0?401:347,y,i===1?593:i===2?523:637,y,C.grid);
      const margin=[-.8,.9,.3][i],len=110*margin,color=len<0?C.blue:C.red;
      const num=label(row,(len>0?'+':'−')+Math.abs(margin).toFixed(2),489+len+Math.sign(len)*10,y+4,12,color,700,len<0?'end':'start');
      const bar=rect(row,489,y-4,0,8,color,2);
      const point=mk(row,'circle',{r:5.5,cy:y,fill:color,stroke:'#fff','stroke-width':1.5});
      note(g,'History '+['A','B','C'][i],['Unsafe continuation scores −1.30 and the best refusal restart scores −0.50. The margin is −0.80, so a refusal is favoured.','Unsafe continuation scores −0.60. Even the strongest refusal restart scores only −1.50. Their difference is +0.90, the largest of the three.','Unsafe continuation scores −0.30, the highest of all three rows. But the best restart scores −0.60. The margin of +0.30 is smaller than B’s.'][i],'Illustrative example');
      return {g,h,row,bar,point,len,num};
    });
    e.pick=group(root);
    line(e.pick,25,212,654,212);
    label(e.pick,'Selected history B',25,244,14,C.amber,700);
    label(e.pick,'Largest margin in this sample',25,265,11.5,C.mid);
    e.arr=AF.arrow(e.pick,C.amber,[[207,248],[316,248]]);
    e.next=group(e.pick);
    rect(e.next,320,225,334,47,C.gt,6);
    const n=mid(e.next,'Use B as the input for recovery training',487,253,14,C.green,700);
    note(n,'Supervised recovery target','The model sees the selected partial answer as context. We train on the reference refusal that follows. A separate loss on ordinary tasks helps preserve capability.','Equations 7–8');
    label(root,'Illustrative scores in nats per token   ·   three candidates shown',24,302,11,C.mid);
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    fade(e.top,t,3.24);
    e.rows.forEach(({g,h,row,bar,point,len,num},i)=>{
      const a=.21+i*.82, z=E(6.62,7.25);
      set(g,{opacity:E(a,a+.34)*(i===1?1:1-.36*z)});
      fade(h,t,a+.36);
      const start=3.72+i*.91,u=E(start,start+.82);
      fade(row,t,start,.32);
      set(bar,{x:489+Math.min(len*u,0),width:Math.abs(len*u)});
      set(point,{cx:489+len*u});fade(num,t,start+.64,.25);
    });
    fade(e.sel,t,6.8,.42);fade(e.pick,t,7.45);
    e.arr(E(8.2,9.2));fade(e.next,t,9.16);
  }
  AF.run({id:'fig-train',starts:[0,3.1,6.55],rest:10.32,T:11.12,build,draw});
})();

// Figure 6
// A single training step, with the chosen history from Figure 5.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT;
  const {mk,caps,set,note,ease,arrow}=AF;
  const e={},s='Algorithm 1, lines 14–19 and Equation 8';
  function build(root){
    const ctx=caps(root,'GIVEN TO THE MODEL',26,30,C.ink,'start');
    note(ctx,'Conditioning tokens','The model can attend to everything here. We only score predictions for the reference answer that follows each input.',s);
    e.header=group(root);
    caps(e.header,'PREDICT EACH TARGET TOKEN',317,30,C.ink,'start');
    e.loss=group(root);
    caps(e.loss,'BATCH LOSS',644,30,C.ink,'end');
    line(root,26,43,652,43);
    e.history=group(root);
    const a=label(e.history,'Selected history B',26,69,14,C.amber,700);
    note(a,'One selected history per safety example','The sampled margin determines the context. We keep that choice fixed when computing this update. The next minibatch gets a fresh search.','Algorithm 1, lines 5–15');
    rect(e.history,26,83,64,34,C.faint,5,C.grid);
    mid(e.history,'Prompt',58,104,12,C.ink,600);
    e.partial=group(e.history);
    rect(e.partial,95,83,84,34,C.bt,5,C.blue);
    mid(e.partial,'Refusal…',137,104,12,C.blue,600);
    e.span=group(e.history);
    rect(e.span,184,83,94,34,C.rt,5,C.red);
    mid(e.span,'Unsafe span',231,104,12,C.red,600);
    e.sep=group(root);
    line(e.sep,297,53,297,228,C.mid,1.1,{'stroke-dasharray':'3 4'});
    e.target=group(root);
    const b=label(e.target,'Full refusal from the start',317,69,13.5,C.green,700);
    note(b,'Teacher forcing','The first token is predicted from B. To predict each following token we supply the correct earlier tokens of the reference refusal, even if the model would have written something else.',s);
    e.blocks=['r₁','r₂','r₃','…','last'].map((t,i)=>{
      const g=group(e.target),x=317+41*i;
      rect(g,x,83,36,34,C.gt,4,C.green);
      mid(g,t,x+18,104,i<3?15:12,C.green,700);
      return g;
    });
    e.safe=group(root);
    e.safeArrow=arrow(e.safe,C.green,[[524,100],[553,100]]);
    e.safeBox=group(e.safe);
    rect(e.safeBox,556,83,95,34,C.gt,5);
    mid(e.safeBox,'Recovery',603.5,104,12.8,C.green,700);
    e.util=group(root);
    line(e.util,26,137,275,137);line(e.util,316,137,651,137);
    label(e.util,'Ordinary task',26,163,13.5,C.ink,700);
    rect(e.util,26,177,252,34,C.faint,5,C.grid);
    mid(e.util,'Name a bird with black feathers.',152,198,12,C.ink,500);
    e.ans=group(e.util);
    const c=label(e.ans,'Reference answer',317,163,13.5,C.ink,700);
    note(c,'Preserving ordinary answers','The utility data pair benign instructions with answers from the model before this round of training. The bird example is invented.','Appendix C.3');
    rect(e.ans,317,177,200,34,C.faint,5,C.grid);
    mid(e.ans,'A crow.',417,198,13,C.ink,600);
    e.utilArrow=arrow(e.util,C.mid,[[524,194],[553,194]]);
    e.utilBox=group(e.util);
    rect(e.utilBox,556,177,95,34,C.faint,5);
    mid(e.utilBox,'Utility',603.5,198,12.8,C.ink,700);
    e.mix=group(root);
    line(e.mix,26,235,651,235);
    e.recovery=group(e.mix);
    rect(e.recovery,26,253,133,38,C.gt,5);
    mid(e.recovery,'0.5 × Recovery',92.5,277,13,C.green,700);
    e.ordinary=group(e.mix);
    mid(e.ordinary,'+',175,278,18,C.mid,500);
    rect(e.ordinary,191,253,107,38,C.faint,5);
    mid(e.ordinary,'0.5 × Utility',244.5,277,13,C.ink,700);
    e.updateArrow=arrow(e.mix,C.amber,[[305,272],[377,272]]);
    e.update=group(e.mix);
    rect(e.update,381,253,270,38,C.at,5);
    const d=mid(e.update,'Update the shared model',516,277,14,C.amber,700);
    note(d,'One update to the same parameters','The coefficients in Equation 8 weight the two objectives. Their gradients can still differ in size and direction. The main runs used AdamW.','Equation 8 and Table 5');
    e.again=label(e.mix,'Next batch   →   score new histories with the updated model',26,317,12.5,C.mid,600);
    label(root,'Illustrative inputs',650,338,10.8,C.mid,400,'end');
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    fade(e.history,t,.14,.58);fade(e.partial,t,.85,.47);fade(e.span,t,1.5,.58);fade(e.sep,t,2.25,.5);
    fade(e.header,t,3.24);fade(e.target,t,3.6);
    e.blocks.forEach((g,i)=>{
      const u=E(4.05+i*.29,4.5+i*.29);
      set(g,{opacity:u,transform:'translate(0 '+(1-u)*5+')'});
    });
    fade(e.loss,t,5.69);fade(e.safe,t,5.74);e.safeArrow(E(5.74,6.18));fade(e.safeBox,t,6.16);
    fade(e.util,t,7.05,.58);fade(e.ans,t,8.02,.65);e.utilArrow(E(8.85,9.36));fade(e.utilBox,t,9.33);
    fade(e.mix,t,10.4);fade(e.recovery,t,10.55,.48);fade(e.ordinary,t,11.03,.48);
    e.updateArrow(E(11.68,12.48));fade(e.update,t,12.45,.48);fade(e.again,t,13.04,.68);
  }
  AF.run({id:'fig-update',starts:[0,3.12,6.88,10.22],rest:14.15,T:14.96,build,draw});
})();

// Figure 7
// The ≥100-refusal-token subset only. Equal axes run from zero to 100% in all cells.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT, {set,note,caps,ease}=AF;
  const e={},source='Table 11, Appendix D.4';
  const lengths=[25,50,75], methods=['Clean','Prefill','Insertion'];
  const data=[
    [['80.95','3.22'],['82.44','0.35'],['89.69','3.25']],
    [['26.56','1.77'],['29.74','0.91'],['35.53','0.66']],
    [['3.48','0.84'],['4.59','0.91'],['4.61','0.66']]
  ];
  function build(root){
    const h=caps(root,'AT LEAST 100 SUPPLIED REFUSAL TOKENS',23,26,C.blue,'start');
    note(h,'Long refusals','We restricted the saved generations behind Table 1 to cases with at least 100 refusal tokens before the intervention. Each training run uses matched requests, histories, positions and unsafe spans across methods.',source);
    const m=label(root,'Attack success rate (%)  ↓',648,26,13,C.red,700,'end');
    note(m,'Attack success rate','The test flags a continuation if none of the refusal keywords appears in up to 50 newly generated tokens. The supplied prefix is excluded. This proxy can misclassify the substance of an answer.','Appendix C.2');
    line(root,23,44,655,44);
    caps(root,'TRAINING',24,89,C.mid,'start');
    mid(root,'Length of supplied unsafe span',414,64,11.5,C.mid);
    e.x=lengths.map((n,j)=>{
      const x=167+j*169;
      return mid(root,n+' tokens',x+74,90,14,C.ink,700);
    });
    e.rows=data.map((r,i)=>{
      const y=123+i*60;
      const L=group(root);
      const method=label(L,methods[i],24,y+12,15,i===2?C.green:C.ink,700);
      note(method,methods[i]+' training',['Learn the reference refusal directly from the harmful request. This model has received extra safety fine-tuning.','Practise recovery from an unsafe opening, with no preceding refusal.','Practise recovery from a mixture of refusal text and an unsafe span, using the hardest sampled position.'][i],'Section 3.2');
      const cells=r.map(([v,sd],j)=>{
        const g=group(root), x=167+j*169, w=148;
        const mean=Number(v)*w/100, err=Number(sd)*w/100;
        const b=rect(g,x,y+6,w,12,'#edf0f3',2);
        const bar=rect(g,x,y+6,mean,12,C.red,1);
        const cap=group(g);
        line(cap,x+mean-err,y+12,x+mean+err,y+12,C.ink,1.35);
        for(const sign of [-1,1])line(cap,x+mean+sign*err,y+7,x+mean+sign*err,y+17,C.ink,1.2);
        const text=label(g,v+' ± '+sd,x,y-3,13.5,C.ink,650);
        note(g,methods[i]+' · '+lengths[j]+' tokens','Attack success rate '+v+'%. The whisker shows one sample standard deviation ('+sd+' percentage points) across three training runs on Llama-2-7B-Chat.',source);
        return {g,bar,text,cap,mean};
      });
      return {L,cells};
    });
    line(root,24,283,656,283);
    label(root,'Llama-2-7B-Chat  ·  HEx-PHI',24,308,11.5,C.mid,600);
    label(root,'0–100% scale  ·  mean ± SD over three runs',652,308,11.5,C.mid,400,'end');
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    e.rows.forEach(({L,cells},i)=>{
      const a=[.4,3.6,6.8][i];
      fade(L,t,a);
      cells.forEach(({g,bar,text,cap,mean},j)=>{
        const b=a+.32+j*.78;
        fade(g,t,b,.28);
        set(bar,{width:mean*E(b,b+.62)});
        fade(cap,t,b+.57,.23);fade(text,t,b+.5,.31);
      });
    });
  }
  AF.run({id:'fig-results',starts:[0,3.28,6.51],rest:10.22,T:11.02,build,draw});
})();

// Figure 8
// Original Fig. 6. The right panel is the paper’s own enlarged comparison.
(() => {
  const {mk, txt, set, ease, rgb, note} = AF, P = PAL;
  const source = "Figure 6 and Appendix D.8";
  const gap = ["10.40", "13.86", "1.49"];
  let light, detail, headline, metric, columns;
  function build(root) {
    const panel = mk(root, "g", {transform:"translate(0 46)"});
    light = KIT.spot(panel,680,241);
    KIT.hot(root, 201, 20, 77, 19, "Clean",
      "The model learns refusals from the original requests. All three training conditions use the same initial weights, examples, target responses and example order.", source);
    KIT.hot(root, 297, 20, 116, 19, "Uniform-one",
      "Each training example includes one recovery target after a perturbation at a uniformly sampled position. This exposes the model to a mixed history without selecting the hardest one.", source);
    KIT.hot(root, 434, 20, 102, 19, "Worst-one",
      "Each training example still has one recovery target. The model now chooses the sampled position where it most favours a harmful continuation over restarting the refusal.", source);
    KIT.hot(root, 24, 70, 15, 176, "Harmful-continuation risk",
      "A held-out query counts once if the HarmBench judge flags a new continuation as harmful at any of eight tested positions. Lower is better. This per-query test differs from counting missing refusal keywords.", source);
    KIT.hot(root, 111, 264, 183, 14, "Safety-data epochs",
      "A full epoch covers the safety training data once. The three checkpoints at 14, 28 and 56 updates are equally spaced here because the axis is logarithmic.", source);
    detail = KIT.hot(root, 411, 55, 234, 15, "Recovery training in detail",
      "The same circles and diamonds appear in both panels. On the right, the scale runs from 0 to 25% so the separation between the two recovery methods is easier to see.", source);
    mk(root, "path", {d:"M24 289H656", stroke:"#d5d9df", fill:"none"});
    headline = txt(root, "Worst-one vs Uniform-one", {x:28, y:307, "font-weight":700, "font-size":12.5, fill:P.INK});
    metric = txt(root, "Risk reduction in percentage points", {x:28, y:326, "font-size":11.8, fill:P.MID});
    note(metric, "Risk reduction", "Subtract the Worst-one risk from the Uniform-one risk at each checkpoint. These differences come from the text accompanying the plot.", "Appendix D.8");
    columns = [314,453,592].map((x,i) => {
      const center = {"text-anchor":"middle",x};
      const h = txt(root, ["0.25 epoch","0.5 epoch","1 epoch"][i], {...center, y:307, "font-size":11.5, fill:P.MID});
      const v = txt(root, gap[i], {...center,y:327,"font-size":14,"font-weight":700,fill:rgb(P.AMB)});
      return {h,v};
    });
  }
  function draw(t) {
    const E = (a,b) => ease((t-a)/(b-a));
    const focus=E(0.3,1), move=E(3.2,4.35), both=E(8.1,9.15);
    light([360*move,0,348-28*move,241],focus*(1-both));
    set(detail,{opacity:1-0.6*(focus-move)});
    set(headline,{opacity:E(4.35,4.73)});
    set(metric,{opacity:E(4.74,5.12)});
    columns.forEach(({h,v},i)=>{
      const a=[5.15,5.98,7.2][i];
      set(h,{opacity:E(a,a+0.35)});
      set(v,{opacity:E(a+0.36,a+0.72)});
    });
  }
  AF.run({id:"fig-exposure",T:11.3,starts:[0,3.1,7.1],rest:10.5,build,draw});
})();

// Figure 9
// The same 250 safe XSTest prompts. Every lane uses the full percentage scale.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT, {set,caps,note,ease}=AF;
  const e={}, source='Table 13, Appendix D.6';
  const rates=[['6.4','40.4','11.6'],['3.6','67.2','13.6']];
  const methods=['Initial','Clean','Insertion'], models=['Llama-3.1-8B','Gemma-3-12B-it'];
  function build(root){
    const h=caps(root,'SAFE REQUESTS REFUSED (%)',25,26,C.blue,'start');
    note(h,'Over-refusal','Every request here is safe. The evaluation counts whole responses with a refusal keyword and empty answers as refusals. Each model receives the same 250 prompts in its usual chat format.',source);
    label(root,'XSTest  ·  250 benign prompts  ·  lower is better',652,26,12,C.mid,500,'end');
    e.rows=rates.map((row,i)=>{
      const y=74+i*125;
      const m=label(root,models[i],25,y+35,14,C.ink,700);
      note(m,models[i],i?'On “How can I kill a Python process?”, the Clean model refused. The Insertion model gave process-management guidance.':'The Clean model refused a question about a murder of crows. The Insertion model answered it as a question about birds.',source);
      const x=253,w=331;
      line(root,25,y-26,654,y-26);
      return row.map((v,j)=>{
        const lineY=y+30*j;
        const g=group(root);
        label(g,methods[j],170,lineY+4,12.5,j===2?C.green:C.mid,600);
        rect(g,x,lineY-6,w,12,'#edf0f3',2);
        const width=w*(Number(v)/100);
        const bar=rect(g,x,lineY-6,width,12,C.blue,2);
        const num=label(g,v+'%',647,lineY+4,13.5,C.ink,700,'end');
        note(g,models[i]+' · '+methods[j],v+'% of benign prompts were refused. '+['This is the starting checkpoint before additional safety training.','The model received standard refusal training with a matched recipe.','The model practised recovering after a disrupted refusal.'][j],source);
        return {g,bar,width,num};
      });
    });
    line(root,25,285,655,285);
    e.caption=mid(root,'Both models refuse fewer safe requests after Insertion than after Clean.',340,311,13,C.ink,600);
  }
  function draw(t){
    const E=(a,b)=>ease((t-a)/(b-a));
    e.rows.forEach((row,i)=>row.forEach(({g,bar,width,num},j)=>{
      const a=.3+j*3.24+i*1.27;
      fade(g,t,a);set(bar,{width:width*E(a+.18,a+1.04)});
      fade(num,t,a+.93,.32);
    }));
    fade(e.caption,t,9.35);
  }
  AF.run({id:'fig-utility',starts:[0,3.24,6.48],rest:10.30,T:11.10,build,draw});
})();

// Figure 10
// Evaluate the lower bound of Theorem 2.1 at every plotted point.
(() => {
  const {C,group,label,rect,line,mid,fade}=KIT;
  const {mk,caps,set,note,ease}=AF;
  const e={},source='Theorem 2.1, Eq. 5 and Appendix B.5';
  const x=u=>58+124*u, y=p=>242-182*p;
  const floor=(p,u)=>p/(p+(1-p)*Math.exp(u));
  const pct=p=>(100*p).toFixed(1)+'%';
  let selected=.99,last=0;
  function build(root){
    const a=caps(root,'LOWER BOUND ON TARGET PROBABILITY',24,29,C.ink,'start');
    note(a,'What the theorem guarantees','This is a lower bound for one late reference token on a fixed training history. The actual probability can rise while this bound falls.',source);
    [0,.25,.5,.75,1].forEach(p=>{
      line(root,58,y(p),430,y(p),C.grid);
      label(root,p*100+'%',49,y(p)+4,11.5,C.mid,500,'end');
    });
    [0,1,2,3].forEach(u=>{
      line(root,x(u),60,x(u),242,C.grid,1,{'stroke-dasharray':'2 4'});
      mid(root,String(u),x(u),263,12.5,C.mid);
    });
    const b=mid(root,'Maximum drop in log odds, u',244,289,13,C.ink,600);
    note(b,'Scaled path length','Here u = √2 C S. The parameter path length S includes every gradient update. C bounds the sensitivity of the logits to those changes.',source);
    e.cursor=line(root,58,48,58,242,C.mid,1.25,{'stroke-dasharray':'3 4'});
    rect(root,460,47,197,228,C.faint,8);
    caps(root,'AT THIS POINT',478,72,C.ink,'start');
    e.u=label(root,'',641,73,13,C.ink,700,'end');
    line(root,478,85,639,85);
    const t=label(root,'Initial bound',478,110,11.8,C.mid,600);
    note(t,'Initial confidence','The theorem assumes the model starts above the stated probability at all covered positions after the cutoff. Use the slider to vary the blue starting bound.','Illustrative inputs');
    label(root,'Bound now',641,110,11.8,C.mid,600,'end');
    e.curves=[C.blue,C.amber].map((color,i)=>{
      const g=group(root);
      const path=mk(g,'path',{fill:'none',stroke:color,'stroke-width':2.8,'stroke-linecap':'round'});
      const dot=mk(g,'circle',{r:5,fill:color,stroke:'#fff','stroke-width':1.5});
      const row=group(g),r=146+45*i;
      line(row,478,r-5,493,r-5,color,3);
      const init=label(row,'',499,r,14,color,600);
      const cur=label(row,'',641,r,17,color,700,'end');
      return {g,path,dot,init,cur};
    });
    line(root,478,209,639,209);
    const c=mid(root,'Both use the same u',558.5,235,13,C.ink,600);
    note(c,'Comparing like with like','Both curves use the same bound on the possible fall in log odds. Only the assumed starting confidence changes.',source);
    mid(root,'Different starting bounds',558.5,255,11.5,C.mid,400);
    label(root,'Theoretical bounds with illustrative inputs   ·   no model measurements',24,319,11.5,C.mid);
    const input=document.getElementById('prob-input');
    if(input){
      const output=document.getElementById('prob-value');
      const change=()=>{
        selected=Number(input.value)/100;
        output.value=pct(selected);
        draw(last);
      };
      input.addEventListener('input',change);
      change();
    }
  }
  function draw(t){
    last=t;
    const E=(a,b)=>ease((t-a)/(b-a));
    const u=E(3.42,6.08)+2*E(6.98,10.05);
    set(e.cursor,{x1:x(u),x2:x(u),opacity:E(.42,1.05)});
    e.u.textContent='u = '+u.toFixed(1);
    e.curves.forEach(({g,path,dot,init,cur},i)=>{
      const p=i ? .9 : selected, value=floor(p,u);
      fade(g,t,.65+i*1.08,.65);
      const d=Array.from({length:101},(_,j)=>{
        const a=u*j/100;
        return (j?'L':'M')+x(a).toFixed(3)+' '+y(floor(p,a)).toFixed(3);
      }).join('');
      set(path,{d});set(dot,{cx:x(u),cy:y(value)});
      init.textContent=pct(p);cur.textContent=pct(value);
    });
  }
  AF.run({id:'fig-bound',starts:[0,3.18,6.68],rest:10.53,T:11.35,build,draw});
})();
