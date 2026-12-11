/* ================= WEEK 5 VISUALS: the well adult ================= */
Object.assign(VTXT,{
w5map:['Mean arterial pressure from a BP reading','Drag the systolic and diastolic sliders to see MAP on the pressure wave. Then pick a sympathetic firing rate and watch the arteriole, TPR and MAP respond.','MAP = DP + 1/3 (SP − DP), so it sits closer to diastolic (120/80 gives 93). MAP = CO × TPR: more sympathetic firing narrows arterioles, raising TPR and MAP; less firing dilates them and lowers MAP.'],
w5thresh:['Moving the cut-off: sensitivity vs specificity','Drag the decision threshold across the overlapping healthy (green) and diseased (red) results. The shaded areas are the false positives and false negatives.','Because healthy and diseased results overlap, no cut-off is perfect. A lower cut-off catches more disease (sensitivity up) but flags more healthy people (specificity down): good for screening, while a high cut-off confirms.'],
w5ppv:['Same test, different prevalence: predictive value','Pick one of the slide examples, or drag prevalence, sensitivity and specificity. The 2×2 table and the PPV and NPV bars update.','Sensitivity and specificity belong to the test, but PPV depends on prevalence. A 95/95 test has a PPV of 16% at 1% prevalence and 89% at 30%: in a mostly healthy population, most positives are false.'],
w5phq:['Reading a PHQ-9, GAD-7 or CAGE score','Choose a tool, then drag the score. The band lights up with the severity and, for PHQ-9 and GAD-7, the action the slides propose.','PHQ-9 (depression, 0-27) and GAD-7 (anxiety, 0-21) both cover the past 2 weeks. Mild means watchful waiting; moderate, consider CBT and medication; severe, treat and consider referral. CAGE 2-3 raises high suspicion of an alcohol problem.']
});
SIDE.add('w5phq');

const w5cl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- MAP calculator and sympathetic tone ---- */
V.w5map=el=>{
 const b=frame(el,{t:'Mean arterial pressure from a BP reading'});
 const FIRE=[{n:'0 AP/s',r:30,tpr:'↓ TPR',map:'↓ MAP',c:'var(--sky)',tx:'No sympathetic firing: smooth muscle relaxes, the arteriole dilates, resistance falls and MAP falls.'},
  {n:'1 AP/s (tone)',r:22,tpr:'normal TPR',map:'normal MAP',c:'var(--ok)',tx:'Resting sympathetic tone (about 1 impulse per second) keeps arterioles partly constricted.'},
  {n:'10 AP/s',r:12,tpr:'↑ TPR',map:'↑ MAP',c:'var(--bad)',tx:'High firing: the arteriole constricts, resistance rises and MAP rises (CO × TPR).'}];
 let sp=120,dp=80,f=1;
 b.innerHTML=`<svg viewBox="0 0 480 210" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Systolic: <b class="spv"></b> mmHg</label><input type="range" min="90" max="200" step="1" value="${sp}" class="rng2 rsp" aria-label="Systolic pressure"><label class="small" style="display:block">Diastolic: <b class="dpv"></b> mmHg</label><input type="range" min="50" max="120" step="1" value="${dp}" class="rng2 rdp" aria-label="Diastolic pressure"></div>
 <div class="vctl"><span class="small">Sympathetic firing to arterioles:</span>${pills(FIRE.map(x=>x.n),f,'pf')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const Y=v=>190-(v-40)/(210-40)*170;
 const draw=()=>{
  if(dp>=sp-10)dp=sp-10;
  b.querySelector('.rdp').value=dp;
  b.querySelector('.spv').textContent=sp;b.querySelector('.dpv').textContent=dp;
  const map=Math.round(dp+(sp-dp)/3);
  const cat=(sp>=135||dp>=85)?['High risk','var(--bad)']:(sp>120||dp>80)?['Medium risk','var(--iod)']:['Low risk','var(--ok)'];
  // pressure wave: two beats, fast systolic rise then diastolic run-off
  let d='';const x0=40,w=280;
  for(let i=0;i<=120;i++){const t=i/120*2,ph=t%1;const v=ph<0.15?dp+(sp-dp)*Math.sin(ph/0.15*Math.PI/2):dp+(sp-dp)*Math.pow(1-(ph-0.15)/0.85,1.5);d+=(i?'L':'M')+(x0+i/120*w).toFixed(1)+' '+Y(v).toFixed(1);}
  let g=T(40,14,'Arterial pressure (mmHg)',{s:12,w:700});
  [60,100,140,180].forEach(v=>{g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(x0-6,Y(v)+4,v,{a:'end',s:10,c:'var(--mute)'});});
  g+=`<path d="${d}" fill="none" stroke="var(--vio)" stroke-width="2.5"/>`;
  g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(map)}" y2="${Y(map)}" stroke="var(--saf)" stroke-width="2" stroke-dasharray="6 4"/>`+T(x0+w+4,Y(map)+4,'MAP '+map,{s:12,w:800,c:'var(--saf)'});
  g+=T(x0+w+4,Y(sp)+4,'SP '+sp,{s:11,c:'var(--mute)'})+T(x0+w+4,Y(dp)+12,'DP '+dp,{s:11,c:'var(--mute)'});
  const F=FIRE[f],cx=420,cy=95;
  g+=T(cx,14,'Arteriole',{a:'middle',s:12,w:700});
  g+=`<circle cx="${cx}" cy="${cy}" r="36" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${F.r}" fill="var(--bad-bg)" stroke="var(--bad)" class="tr" style="transition:r .5s ease"/>`;
  g+=T(cx,150,F.tpr,{a:'middle',s:12.5,w:800,c:F.c})+T(cx,170,F.map,{a:'middle',s:12.5,w:800,c:F.c});
  sv.innerHTML=g;
  info.innerHTML=`<b>${sp}/${dp}: MAP = ${dp} + 1/3 × (${sp} − ${dp}) = ${map} mmHg.</b> Heart and Stroke category: <b style="color:${cat[1]}">${cat[0]}</b>.<div class="rx">${F.n}: ${F.tx}</div>`;
 };
 b.querySelector('.rsp').oninput=e=>{sp=w5cl(+e.target.value,90,200);draw();};
 b.querySelector('.rdp').oninput=e=>{dp=w5cl(+e.target.value,50,120);draw();};
 b.querySelectorAll('.pf .pill').forEach(p=>p.onclick=()=>{f=+p.dataset.i;setPills(b.querySelector('.pf'),f);draw();});
 draw();
};

/* ---- threshold over overlapping distributions ---- */
const w5erf=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y;};
const w5cdf=(x,m,s)=>0.5*(1+w5erf((x-m)/(s*Math.SQRT2)));
V.w5thresh=el=>{
 const b=frame(el,{t:'Moving the cut-off: sensitivity vs specificity'});
 const H={m:40,s:10},D={m:70,s:12};let th=55;
 b.innerHTML=`<svg viewBox="0 0 480 200" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Decision threshold: <b class="thv"></b> (positive if above)</label><input type="range" min="15" max="100" step="1" value="${th}" class="rng2 rth" aria-label="Decision threshold"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>30+(v-10)/(105-10)*430,pdf=(x,m,s)=>Math.exp(-0.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
 const peak=pdf(40,40,10),Yp=p=>160-p/peak*125;
 const path=(m,s,lo,hi,close)=>{let d='';for(let x=lo;x<=hi+0.001;x+=0.5){d+=(d?'L':'M')+X(x).toFixed(1)+' '+Yp(pdf(x,m,s)).toFixed(1);}return close?d+`L${X(hi).toFixed(1)} 160L${X(lo).toFixed(1)} 160Z`:d;};
 const draw=()=>{
  b.querySelector('.thv').textContent=th;
  const sens=1-w5cdf(th,D.m,D.s),spec=w5cdf(th,H.m,H.s);
  let g=`<line x1="30" x2="460" y1="160" y2="160" stroke="var(--ink)"/>`+T(245,192,'Test result →',{a:'middle',s:11,c:'var(--mute)'});
  g+=`<path d="${path(H.m,H.s,10,105,1)}" fill="var(--ok-bg)" stroke="none"/><path d="${path(D.m,D.s,10,105,1)}" fill="var(--bad-bg)" stroke="none" opacity=".85"/>`;
  g+=`<path d="${path(H.m,H.s,th,105,1)}" fill="var(--ok)" opacity=".55" class="tr"/><path d="${path(D.m,D.s,10,th,1)}" fill="var(--bad)" opacity=".55" class="tr"/>`;
  g+=`<path d="${path(H.m,H.s,10,105,0)}" fill="none" stroke="var(--ok)" stroke-width="2"/><path d="${path(D.m,D.s,10,105,0)}" fill="none" stroke="var(--bad)" stroke-width="2"/>`;
  g+=T(X(40),Yp(peak)-6,'Healthy',{a:'middle',s:12,w:700,c:'var(--ok)'})+T(X(78),Yp(pdf(70,70,12))-6,'Disease',{a:'middle',s:12,w:700,c:'var(--bad)'});
  g+=`<line x1="${X(th)}" x2="${X(th)}" y1="18" y2="168" stroke="var(--ink)" stroke-width="2.5"/>`+T(X(th),14,'threshold',{a:'middle',s:11,w:700});
  g+=T(X(th)-6,178,'← negative',{a:'end',s:11,c:'var(--mute)'})+T(X(th)+6,178,'positive →',{s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>Sensitivity ${Math.round(sens*100)}%</b> (diseased above the line) · <b>Specificity ${Math.round(spec*100)}%</b> (healthy below the line).<br>Dark red = <b>false negatives</b> (disease called negative); dark green = <b>false positives</b> (healthy called positive).<div class="rx">${th<50?'Low cut-off: few false negatives, many false positives. This is an exclusion limit, the kind of setting used to screen or rule out.':th>65?'High cut-off: few false positives, many false negatives. This is a confirmation limit, used to rule in.':'Middle cut-off: a trade-off; both kinds of error occur.'}</div>`;
 };
 b.querySelector('.rth').oninput=e=>{th=w5cl(+e.target.value,15,100);draw();};
 draw();
};

/* ---- prevalence and predictive value ---- */
V.w5ppv=el=>{
 const b=frame(el,{t:'Same test, different prevalence: predictive value'});
 const PRE=[{n:'1% prevalence (95/95)',p:1,se:95,sp:95,N:10000},{n:'30% prevalence (95/95)',p:30,se:95,sp:95,N:1000},{n:'CK-MB at 5%',p:5,se:90,sp:90,N:1000},{n:'CK-MB at 50%',p:50,se:90,sp:90,N:1000}];
 let k=0,p=1,se=95,sp=95,N=10000;
 b.innerHTML=pills(PRE.map(x=>x.n),k,'pp')+`<svg viewBox="0 0 480 170" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Prevalence: <b class="pv"></b>%</label><input type="range" min="0.5" max="60" step="0.5" value="${p}" class="rng2 rp" aria-label="Prevalence"><label class="small" style="display:block">Sensitivity: <b class="sev"></b>%</label><input type="range" min="50" max="99" step="1" value="${se}" class="rng2 rse" aria-label="Sensitivity"><label class="small" style="display:block">Specificity: <b class="spv"></b>%</label><input type="range" min="50" max="99" step="1" value="${sp}" class="rng2 rsp" aria-label="Specificity"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const fmt=n=>Math.round(n).toLocaleString('en-CA');
 const draw=()=>{
  b.querySelector('.pv').textContent=p;b.querySelector('.sev').textContent=se;b.querySelector('.spv').textContent=sp;
  b.querySelector('.rp').value=p;b.querySelector('.rse').value=se;b.querySelector('.rsp').value=sp;
  const dis=N*p/100,hea=N-dis,TP=dis*se/100,FN=dis-TP,TN=hea*sp/100,FP=hea-TN;
  const ppv=TP/(TP+FP)*100,npv=TN/(TN+FN)*100;
  let g=T(10,16,`Population ${fmt(N)}`,{s:12,w:700});
  const cx=[150,250],cy=[50,95],cw=96,ch=40;
  g+=T(cx[0]+cw/2,34,'Disease',{a:'middle',s:11.5,w:700,c:'var(--bad)'})+T(cx[1]+cw/2,34,'No disease',{a:'middle',s:11.5,w:700,c:'var(--ok)'});
  g+=T(140,cy[0]+25,'Test +',{a:'end',s:11.5,w:700})+T(140,cy[1]+25,'Test −',{a:'end',s:11.5,w:700});
  [[TP,'TP',0,0,'var(--bad-bg)'],[FP,'FP',1,0,'var(--iod-bg)'],[FN,'FN',0,1,'var(--iod-bg)'],[TN,'TN',1,1,'var(--ok-bg)']].forEach(([v,l,i,j,c])=>{g+=`<rect x="${cx[i]}" y="${cy[j]}" width="${cw}" height="${ch}" rx="6" fill="${c}" stroke="var(--line)"/>`+T(cx[i]+cw/2,cy[j]+17,l,{a:'middle',s:10.5,c:'var(--mute)'})+T(cx[i]+cw/2,cy[j]+33,fmt(v),{a:'middle',s:14,w:800});});
  const bar=(y,lab,val,col)=>`<rect x="360" y="${y}" width="110" height="14" rx="7" fill="var(--panel)" stroke="var(--line)"/><rect x="360" y="${y}" width="${Math.max(3,val*1.1)}" height="14" rx="7" fill="${col}" class="tr"/>`+T(360,y-4,`${lab} ${val.toFixed(1)}%`,{s:12,w:800,c:col});
  g+=bar(62,'PPV',ppv,'var(--vio)')+bar(110,'NPV',npv,'var(--sky)');
  g+=T(150,158,`PPV = TP/(TP+FP) = ${fmt(TP)}/${fmt(TP+FP)}`,{s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>At ${p}% prevalence, ${ppv.toFixed(1)}% of positive results are true.</b> ${ppv<50?`Most positives (${fmt(FP)} of ${fmt(TP+FP)}) are false: the healthy majority supplies them even at ${sp}% specificity.`:'Most positives are now real because the disease is common in this group.'}<div class="rx">Sensitivity and specificity stayed at ${se}% and ${sp}%; only prevalence decides how much a positive result means.</div>`;
 };
 b.querySelectorAll('.pp .pill').forEach(x=>x.onclick=()=>{k=+x.dataset.i;const P=PRE[k];p=P.p;se=P.se;sp=P.sp;N=P.N;setPills(b.querySelector('.pp'),k);draw();});
 const off=()=>{setPills(b.querySelector('.pp'),-1);};
 b.querySelector('.rp').oninput=e=>{p=w5cl(+e.target.value,0.5,60);off();draw();};
 b.querySelector('.rse').oninput=e=>{se=w5cl(+e.target.value,50,99);off();draw();};
 b.querySelector('.rsp').oninput=e=>{sp=w5cl(+e.target.value,50,99);off();draw();};
 draw();
};

/* ---- PHQ-9 / GAD-7 / CAGE score reader ---- */
V.w5phq=el=>{
 const b=frame(el,{t:'Reading a PHQ-9, GAD-7 or CAGE score'});
 const TOOLS=[
  {n:'PHQ-9',what:'Depression, past 2 weeks',max:27,bands:[[0,4,'None','None','var(--ok)'],[5,9,'Mild','Watchful waiting; repeat at follow-up','var(--sky)'],[10,14,'Moderate','Consider CBT and pharmacotherapy','var(--iod)'],[15,19,'Moderately severe','Start pharmacotherapy and CBT now','var(--saf)'],[20,27,'Severe','Pharmacotherapy and CBT; consider psychiatry referral','var(--bad)']],note:'Item 9 asks about thoughts of being better off dead or of self-harm: always follow up a positive answer, whatever the total.'},
  {n:'GAD-7',what:'Anxiety, past 2 weeks',max:21,bands:[[0,5,'None','None','var(--ok)'],[6,10,'Mild','Watchful waiting; repeat at follow-up','var(--sky)'],[11,15,'Moderate','Consider CBT and pharmacotherapy','var(--iod)'],[16,21,'Severe','Pharmacotherapy and CBT; consider psychiatry referral','var(--bad)']],note:'Bands from the slide table. Another slide uses cut-offs of 5, 10 and 15 (mild, moderate, severe), with 10 or more prompting further evaluation.'},
  {n:'CAGE',what:'Alcohol: Cut down, Annoyed, Guilty, Eye-opener',max:4,bands:[[0,1,'Low risk','','var(--ok)'],[2,3,'High suspicion','','var(--iod)'],[4,4,'Virtually diagnostic','','var(--bad)']],note:'One point for each yes. Pair with AUDIT (20+ suggests addiction) for a fuller picture.'}];
 let t=0,sc=[7,7,1];
 b.innerHTML=pills(TOOLS.map(x=>x.n),t,'pt')+`<svg viewBox="0 0 480 120" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Score: <b class="scv"></b></label><input type="range" min="0" max="27" step="1" value="${sc[0]}" class="rng2 rsc" aria-label="Score"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rg=b.querySelector('.rsc');
 const draw=()=>{
  const Tl=TOOLS[t],s=sc[t];rg.max=Tl.max;rg.value=s;b.querySelector('.scv').textContent=`${s} / ${Tl.max}`;
  const X=v=>20+v/(Tl.max+1)*440;
  let g=T(20,18,`${Tl.n}: ${Tl.what}`,{s:12.5,w:700});
  const cur=Tl.bands.find(B=>s>=B[0]&&s<=B[1]);
  Tl.bands.forEach(B=>{const on=B===cur;g+=`<rect x="${X(B[0])}" y="34" width="${X(B[1]+1)-X(B[0])-2}" height="30" rx="6" fill="${B[4]}" opacity="${on?.9:.22}" class="tr"/>`+T((X(B[0])+X(B[1]+1))/2-1,53,B[0]===B[1]?B[0]:`${B[0]}-${B[1]}`,{a:'middle',s:11,w:700,c:on?'#fff':'var(--ink)'});});
  g+=`<path d="M${X(s+0.5)} 32 l-6 -9 h12 z" fill="var(--ink)"/>`;
  g+=T(X(s+0.5),88,cur[2],{a:'middle',s:13,w:800,c:cur[4],h:1});
  sv.innerHTML=g;
  info.innerHTML=`<b>${Tl.n} ${s}: ${cur[2]}.</b>${cur[3]?` Proposed action: ${cur[3]}.`:' (The slides give an interpretation for CAGE, not a treatment action.)'}<div class="rx">${Tl.note}</div>`;
 };
 b.querySelectorAll('.pt .pill').forEach(x=>x.onclick=()=>{t=+x.dataset.i;setPills(b.querySelector('.pt'),t);draw();});
 rg.oninput=e=>{sc[t]=w5cl(+e.target.value,0,TOOLS[t].max);draw();};
 draw();
};

VMAPX['w5-bp']=Object.assign(VMAPX['w5-bp']||{},{'Mean arterial pressure: the equations':['w5map']});
VMAPX['w5-labmed']=Object.assign(VMAPX['w5-labmed']||{},{'Accuracy, precision, sensitivity and specificity':['w5thresh'],'Prevalence and predictive value':['w5ppv']});
VMAPX['w5-anxiety']=Object.assign(VMAPX['w5-anxiety']||{},{'Screening tools and scores':['w5phq']});
