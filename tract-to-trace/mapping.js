// Synthetic teaching case. Geometry is controlled by the model, never estimated from EMG.
const mappingCase=(()=>{
  const references={
    sep:['MacDonald et al. · ISIN recommendations','Median nerve SEPs, subdural strips and the central sulcus. See Figure 15.','https://doi.org/10.1016/j.clinph.2018.10.008'],
    variants:['Romstöck et al. · Central sulcus localization','Phase reversal in 230 patients with tumors and atypical response patterns.','https://jnnp.bmj.com/content/72/2/221'],
    strip:['Saito et al. · Direct cortical monitoring','Six-contact strip, median nerve phase reversal and contralateral hand recordings.','https://pubmed.ncbi.nlm.nih.gov/30875689/'],
    polarity:['Simon · Bipolar cortical stimulation','Motor monitoring through two adjacent contacts on the motor strip. See section IV.','https://www.iomcworld.org/open-access/intraoperative-neurophysiologic-sensorimotor-mapping-a-review-2155-9562.S3-002.pdf#page=6'],
    apb:['Motoyama et al. · Hand muscle recordings','Polyphasic APB responses to direct cortical stimulation. See Table 1 and Figure 2.','https://doi.org/10.2176/nmc.51.15'],
    motor:['MacDonald et al. · ASNM position statement','Physiology and interpretation of intraoperative motor evoked potentials.','https://asnm.org/wp-content/uploads/2023/05/Intraoperative_Motor_Evoked_.pdf'],
    anatomy:['UTHealth Houston · Corticospinal pathway','Motor cortex, descending axons and spinal motor circuits.','https://nba.uth.tmc.edu/neuroanatomy/L6/Lab06p32_index.html'],
    suction:['Raabe et al. · Continuous dynamic mapping','Cathodal stimulation through a suction tip, with five 500 µs pulses at 4 ms intervals.','https://pubmed.ncbi.nlm.nih.gov/24628613/'],
    device:['Spes Medica · DryTouch','Manufacturer’s description of the suction stimulator. Instrument design only.','https://www.spesmedica.com/en/iom/stimulation-probes/'],
    combined:['Clinical Neurophysiology · Motor monitoring and continuous mapping','Direct cortical monitoring alongside dynamic subcortical mapping during tumor resection.','https://pubmed.ncbi.nlm.nih.gov/40902336/'],
    linear:['Subcortical stimulation and tract proximity','Study reporting an approximately linear relationship under its test conditions.','https://pmc.ncbi.nlm.nih.gov/articles/PMC10501987/'],
    limits:['Shiban et al. · Stimulation threshold and distance','Nonlinear findings and the influence of stimulus duration.','https://pubmed.ncbi.nlm.nih.gov/26047412/']
  }
  const limits='The rough 1 mA per 1 mm relationship refers to the lowest current that evokes a reproducible response under particular conditions. At a fixed 10 mA, a reproducible response indicates a threshold of 10 mA or less. It cannot give an exact distance. Pulse duration, tissue properties, fluid and probe contact all matter. Absence of a response does not establish a safe margin.';
  const parallel='Direct cortical stimulation and dry-touch suction mapping run throughout the same resection interval. Each sweep starts at its own stimulus. The colored pulses separate the sources visually and do not prescribe a pulse schedule.';
  const montage='In this case, contact 3 is the anode (+) over left M1 and contact 2 is the cathode (−) just anterior to it. Both contacts lie on the precentral side of the central sulcus. The arc shows the direction of conventional current through tissue. The descending light shows neural activity recruited near contact 3. The exact field and recruitment depend on anatomy and electrode placement.';
  const suction='The exposed suction tip is the cathode (−) of a separate monopolar circuit with a distant return electrode outside the drawing. In this case it delivers five 10 mA pulses, each 500 µs wide. The interstimulus interval (ISI) is 4 ms from one pulse onset to the next.';
  const lessons=[
    ['Phase reversal','mapping','01  /  Right median SSEP','Phase reversal',
      'Right median nerve stimulation produces opposite peaks at contacts 3 and 4. The reversal near 20 ms places the left central sulcus between them.',
      'A 1 × 6 strip crosses the exposed left hand area. Each contact records against the same reference. In this case the contacts run from anterior (1) to posterior (6). Select any row or numbered contact to compare the waveforms.',
      'Negative is up. The anterior P20 points down and the posterior N20 points up. Both reflect the electrical field of a sensory response in the postcentral region. This is a landmark for the sulcus. Motor function still needs confirmation. Mass effect and strip position can obscure the reversal.',
      ['sep','variants','strip']],
    ['Motor site','mapping','02  /  Cortical localization','The hand area',
      'Contact 3 sits over the precentral gyrus, just anterior to the reversal. Compare it with contact 4 before testing the hand area of primary motor cortex (M1).',
      'The precentral gyrus contains primary motor cortex (M1). The postcentral gyrus contains primary somatosensory cortex (S1). The P20 at 3 helps localize the anterior side of the sulcus, but it is a sensory potential.',
      'The strip samples the hand region in this illustration. The phase reversal alone cannot identify a motor representation. Direct testing of the selected site supplies the functional evidence.',
      ['sep','variants','strip']],
    ['Hand CMAP','mapping','03  /  Direct cortical MEP','Hand response',
      'The anode at 3 (+) targets M1. Contact 2 (−) is the precentral return. Stimulation evokes a repeatable CMAP in the right abductor pollicis brevis (APB).',
      montage,
      'Activity descends the corticospinal tract (CST), crosses in the lower medulla and recruits spinal motor neurons. The median nerve carries impulses to the right thumb muscle. The resulting compound muscle action potential (CMAP) is the muscle response to direct cortical stimulation (DC-MEP). Compare the repeat sweep with the dashed baseline.',
      ['polarity','apb','strip','motor','anatomy']],
    ['Resection','mapping','04  /  Tumor resection','Two stimuli',
      'DC-MEP monitoring continues as the cathodal DryTouch tip maps the cavity wall at 10 mA. Hover over or tap the tip to see the pulse train.',
      parallel+' Both recordings come from the right APB. The upper trace follows cortical stimulation through contacts 3 (+) and 2 (−). The lower trace tests whether the probe recruits motor fibers at its current position.',
      suction,
      ['combined','suction','device','polarity','motor']],
    ['CST approach','mapping','05  /  Subcortical mapping','Approaching the CST',
      'Drag the tip toward the highlighted corticospinal tract (CST). In this model a second hand response appears at a gap of 10 mm or less.',
      'The slider replays an illustrative cut through a tumor. The ruler measures the drawn gap to the nearest highlighted fiber. The 10 mA probe current stays fixed. The cortical hand response remains present throughout.',
      limits,['suction','linear','limits']],
    ['Two responses','mapping','06  /  Case review','The probe responds',
      'At the modeled 10 mm gap, both stimuli evoke a hand response. The new probe response indicates nearby excitable motor fibers. The cortical response persists.',
      'The case pauses at the first positive probe site. The cortical trace tests conduction from the stimulated cortex to the sampled muscle. The probe trace shows local recruitment of motor fibers. These observations answer different questions. Neither predicts the patient’s outcome by itself.',
      limits,['combined','motor','linear','limits']]
  ]
  const durations=[10500,8700,10000,11200,11800,10600]
  function reader(sources){
    const [, ,category,title,desc,detail,more,keys]=lessons[state.index]
    const note='<p class="fine">Fictional teaching case. All waveforms, latencies and distances are simulated. Tissue boundaries and fiber paths are schematic. This model cannot guide a resection or determine clinical thresholds.</p>'
    const overview='<p>A left frontal tumor lies near the corticospinal fibers serving the right hand. The strip is drawn above a parasagittal cut through the hand area, anterior to the left. Structures at different depths are projected together. The tumor and surgical opening are illustrative. Only the tip-to-tract ruler uses model millimeters.</p>'
    const timing='<h3>Reading the recordings</h3><p>The six sensory traces share a reference and show negative voltage upward. Muscle sweeps start at their respective stimuli and use arbitrary voltage units. The dashed cortical trace is the baseline. Overlapping motor unit responses produce the sharp peaks and troughs of these polyphasic examples. Waveform shape, latency and amplitude can vary. Stimulus artifacts are omitted.</p>'
    return (sources?'<div class="eyebrow">Tract to Trace · Brain mapping</div><h2 id="reader-title">Sources &amp; model notes</h2>'+overview+'<h3>Two stimulation circuits</h3><p>'+montage+'</p><p>'+suction+'</p><p>'+parallel+'</p><h3>What 10 mA means</h3><p>'+limits+'</p>':
      '<div class="eyebrow">'+category+'</div><h2 id="reader-title">'+title+'</h2><p>'+desc+'</p><p>'+detail+'</p><p>'+more+'</p>')+
      timing+note+'<h3>References</h3>'+citations(sources?Object.keys(references):keys)
  }

  // One horizontal time base per sweep. Negative voltage is plotted up.
  const bell=(x,at,w)=>Math.exp(-.5*((x-at)/w)**2)
  const strength=[.16,.47,.89,-1,-.48,-.18]
  const sense=(t,j)=>strength[j]*(12*bell(t,20,1.65)-7*bell(t,26,2.54)+1.9*bell(t,34,3.6))+
    .38*Math.sin(t*1.14+j)+.28*Math.cos(t*.72-j)-1.35*bell(t,13.3,1.03)
  // Illustrative right APB deflections [time in ms, amplitude, repeat amplitude].
  // Stagger the phases and vary secondary peaks independently of the stimulus train.
  const corticalAPB=[
    [23.6,0,0],[24.1,2,1.6],[24.7,-6,-5],[25.1,-3,-2],[25.6,7,6],
    [26.4,-22,-20],[26.85,-6,-8],[27.1,-9,-11],[27.85,21,22],[28.35,9,7],
    [28.7,12,9],[29.35,-14,-16],[29.95,-4,-6],[30.35,-7,-5],[31.15,10,12],
    [31.8,4,3],[32.35,6,5],[33.25,-6,-7.5],[34.1,-2,-1],[35.2,3.5,4.5],
    [36.1,1,1.5],[36.7,1.5,1.1],[38,-1.6,-2],[39.4,-.5,-.4],[40.5,.6,.8],[42,0,0]
  ]
  const probeAPB=[
    [21.6,0],[22.1,1.2],[22.65,-4],[23.3,4.5],[23.9,-9],[24.3,-5],
    [24.95,-18],[25.55,3],[25.9,1],[26.5,17],[27.15,7],[27.7,-13],
    [28.05,-6],[28.5,-8],[29.25,9.5],[29.9,4],[30.3,6],[31.35,-6.5],
    [32.1,-2],[32.55,-3],[33.6,3.7],[34.4,1.2],[35,1.8],[36.4,-1.4],[38.3,.7],[40,0]
  ]
  function muscle(probe=false,repeat=false){
    const points=probe?probeAPB:corticalAPB,k=repeat?2:1
    let j=1
    return wave(t=>{
      const x=t-(repeat?.32:0)
      if(x<=points[0][0]||x>=points.at(-1)[0])return 0
      while(x>points[j][0])j++
      const a=points[j-1],b=points[j],u=(x-a[0])/(b[0]-a[0])
      return a[k]+(b[k]-a[k])*u*(1+1.25*(1-u)*(u-.5))
    },25)
  }
  function wave(fn,center){
    let points=''
    for(let i=0;i<=400;i++)points+=(i?'L':'M')+i+' '+(center+fn(i/8)).toFixed(2)
    return points
  }
  function grid(h){
    return '<path d="M0 '+h/2+'h400'+Array.from({length:11},(_,i)=>'M'+(i*40)+' 0v'+h).join('')+'" class="mapGrid"/>'
  }
  function stripChart(){
    return '<div class="mapHeading"><b>1 × 6 strip</b><span>Common reference · Negative up ↑</span></div>'+
      strength.map((k,j)=>'<button type="button" data-row="'+(j+1)+'" aria-label="Inspect contact '+(j+1)+'" class="mapRow">'+
      '<b>'+(j+1)+'</b><svg viewBox="0 0 400 28" preserveAspectRatio="none" aria-hidden="true">'+grid(28)+
      '<path d="M160 0V28" stroke="#9ef4f977" stroke-dasharray="2 2"/><path class="mapPlot" d="'+wave(t=>sense(t,j),14)+'"/>'+
      (j===2||j===3?'<circle cx="160" cy="'+(14+sense(20,j))+'" r="2.9" fill="currentColor"/>':'')+
      '<rect class="mapSweep" width="2" height="28" fill="currentColor"/></svg><span>'+(['','','P20','N20','',''][j])+'</span></button>').join('')+
      '<div class="mapAxis"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span><span>50 ms</span></div>'+
      '<div id="contactNote" aria-live="polite"></div>'
  }
  function motorChart(probe){
    const response=muscle(probe,!probe)
    return '<div class="mapMotor '+(probe?'probe':'cortical')+'"><div class="mapHeading"><b>'+
      (probe?'DryTouch · Cathodal · 10 mA':'DC-MEP · 3+ / 2−')+'</b><span '+(probe?'id="probeStatus" role="status"':'')+'>'+
      (probe?'No response':'CMAP present')+'</span></div><svg viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden="true">'+grid(50)+
      '<path class="mapNoise" d="'+wave(t=>.42*Math.sin(4*t)+.26*Math.cos(8*t)+.25*Math.sin(t),25)+'"/>'+
      (probe?'':'<path class="mapGhost" d="'+muscle()+'"/>')+
      '<path class="mapPlot" d="'+response+'"/><rect class="mapSweep" width="2" height="50" fill="currentColor"/></svg></div>'
  }
  let gap=19,selected=3,ui,paths,manual=false
  const notes=['Far anterior. Only a small deflection is visible.','Anterior to the sulcus. The positivity is smaller here.','P20 points down over the precentral gyrus.','N20 points up over the postcentral gyrus.','A smaller negativity remains posteriorly.','Far posterior. The response has diminished.']
  function inspect(n){
    selected=n
    for(const el of $$('[data-row],[data-contact]')){
      const match=+(el.dataset.row||el.dataset.contact)===n
      el.setAttribute('aria-pressed',String(match))
    }
    $('#contactNote').textContent=n+'  ·  '+notes[n-1]
  }
  function panel(i){
    const box=$('#traces')
    box.hidden=false
    selected=i===0?4:3
    manual=false;gap=[19,19,19,19,15,10][i]
    if(i<2){
      box.innerHTML=stripChart()
      for(const row of $$('[data-row]'))row.onclick=()=>{stop();inspect(+row.dataset.row)}
    }else{
      box.innerHTML='<div class="mapHeading mapMuscle"><b>Right APB</b><span>Simulated · 0–50 ms per stimulus</span></div>'+
        motorChart(false)+(i>=3?motorChart(true):'')+
        '<div class="mapAxis"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span><span>50 ms</span></div>'+
        (i===2?'<div class="mapCompare"><i></i>Baseline <i></i>Repeat</div><div class="apbDetail"><div class="apbImage">'+picture('apb')+'<i></i><i></i></div><div><b>Right hand</b><br>APB recording site<br>at the base of the thumb</div></div>':
        '<div class="mapGap"><label for="probeGap">Drag tip · Model gap to CST</label><output id="modelGap" for="probeGap"></output></div>'+
        '<input id="probeGap" type="range" min="6" max="20" step=".1" value="'+gap+'" dir="rtl" aria-describedby="mapLimit">'+
        '<div class="gapScale"><span>20 mm</span><span>10</span><span>6 mm</span></div>'+
        '<div id="mapLimit">10 mm is a teaching estimate. Current alone cannot measure distance.</div>')
      if(i>=3)$('#probeGap').oninput=e=>explore(+e.target.value)
    }
  }

  const teal='#64f2e1',amber='#ffbf5c',purple='#ceb1ff'
  const cst='M460 160 C455 215 418 249 418 350 C418 429 464 507 478 608'
  const lowerCST='M418 350 C418 429 464 507 478 608'
  const tumor='M154 272 Q163 247 196 250 C218 225 246 264 255 284 Q261 309 302 316 Q353 315 358 351 C366 381 342 389 344 414 Q330 459 294 458 C268 494 224 476 209 464 C171 478 139 449 139 424 Q103 400 129 349 Q101 308 154 272Z'
  function nameTag(x,y,w,name,color='#edf5fd'){
    return '<g class="mapLabel" transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-20" width="'+w+'" height="40" rx="12" fill="#081421" fill-opacity=".93"/><text y="7" text-anchor="middle" fill="'+color+'">'+name+'</text></g>'
  }
  function anatomy(i){
    const mapping=i>=3,motor=i>=2
    const dots=Array.from({length:206},(_,j)=>{
      const x=(j*37.53)%247+118,y=(j*7.17+j*j*4.53)%245+240
      return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(j%6+1)+'" ry="'+(j%4+2)+'" fill="'+(j%2?'#c8a5f9':'#3d2c61')+'" opacity=".22"/>'
    }).join('')
    const fibers=Array.from({length:13},(_,j)=>{
      const v=j-6
      return '<path d="M'+(454+v*5)+' 163 C'+(446+v*5)+' 214 '+(418+v*3)+' 253 '+(418+v*3)+' 350 C'+(418+v*3)+' 429 '+(464+v*2)+' 507 '+(478+v*2)+' 608" fill="none" stroke="'+(j%3?'#78f9ee':'#edffff')+'" stroke-width="'+(1.4+j%3*.35)+'" opacity=".88"/>'
    }).join('')
    const cortex=['M338 167 Q383 114 477 151 Q508 160 497 199 Q477 200 457 176 Q399 150 338 179Z',
      'M521 180 Q533 114 671 150 Q693 157 686 182 Q637 148 568 168 Q541 173 528 194Z']
    return `<svg class="mapDrawing" viewBox="0 0 900 650" aria-hidden="true">
      <defs>
        <clipPath id="lesionShape"><path d="${tumor}"/></clipPath>
        <radialGradient id="lesion"><stop stop-color="#9d7196"/><stop offset=".62" stop-color="#926f98"/><stop offset=".91" stop-color="#704a78"/><stop offset="1" stop-color="#b18dbe"/></radialGradient>
        <linearGradient id="housing" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#bfdcee" stop-opacity=".75"/><stop offset=".14" stop-color="#6190a9" stop-opacity=".64"/><stop offset=".72" stop-color="#324f64" stop-opacity=".84"/><stop offset="1" stop-color="#d6e5e4" stop-opacity=".8"/></linearGradient>
        <linearGradient id="steel"><stop stop-color="#1a2a39"/><stop offset=".16" stop-color="#5c7589"/><stop offset=".37" stop-color="#e6f8ff"/><stop offset=".55" stop-color="#98b4c9"/><stop offset=".86" stop-color="#526879"/><stop offset="1" stop-color="#1e3142"/></linearGradient>
        <linearGradient id="arcColor" x1="1" x2="0"><stop stop-color="${teal}"/><stop offset=".52" stop-color="#f4ffff"/><stop offset="1" stop-color="${purple}"/></linearGradient>
        <path id="currentArc" d="M460 144 C458 208 362 208 360 144" pathLength="100"/>
        <radialGradient id="mapTurq"><stop stop-color="#affffa"/><stop offset="1" stop-color="#27ebdf" stop-opacity="0"/></radialGradient>
        <radialGradient id="mapGold"><stop stop-color="#ffffc2"/><stop offset=".4" stop-color="#ffb535" stop-opacity=".75"/><stop offset="1" stop-color="#f68121" stop-opacity="0"/></radialGradient>
        <radialGradient id="wall"><stop stop-color="#121627"/><stop offset=".82" stop-color="#3e253e"/><stop offset="1" stop-color="#795061"/></radialGradient>
      </defs>
      <g class="mapLabel mapOrient"><text x="22" y="70">A</text><text x="807" y="70">P</text></g>
      <g opacity="${motor?.94:.64}">
        <path d="${cst}" stroke="#092c36" opacity=".44" stroke-width="48" fill="none"/>
        <path d="${cst}" stroke="#105f67" stroke-width="36" fill="none"/>
        ${fibers}
      </g>
      <path d="${cortex[0]}" fill="#22e1d2" stroke="#98ffeb" opacity=".76"/>
      <path d="${cortex[1]}" fill="#ad85ee" stroke="#dac3fa" opacity="${motor?.34:.85}"/>
      <path d="${tumor}" fill="url(#lesion)" stroke="#714b74" stroke-width="3"/>
      <g clip-path="url(#lesionShape)">${dots}</g>
      <path d="M170 309 Q202 264 226 299 T296 343 M152 406 C170 441 189 425 209 441 S264 454 293 442" stroke="#f0c0e2" stroke-width="2.6" opacity=".34" fill="none"/>
      ${mapping?'<path id="mapCavity" stroke="#be8b90" stroke-width="4" fill="url(#wall)"/>':''}
      <g class="mapLabel" fill="none" stroke="#1d2733" stroke-width="2.2">
        <path d="M510 153 Q519 193 498 216 L577 264 H604"/>
        <path d="M262 426 L207 508 H178"/>
        <path d="M445 453 L523 409 H589"/>
      </g>
      ${nameTag(665,264,190,'Central sulcus')}
      ${nameTag(149,509,131,'Tumor',purple)}
      ${nameTag(631,409,241,'Corticospinal tract',teal)}
      <g fill="#12202a"><circle cx="498" cy="216" r="5"/><circle cx="262" cy="426" r="5"/><circle cx="445" cy="453" r="5"/></g>
      ${i<2?`<g class="mapLabel">
        <path d="M317 48 H467" stroke-width="2" stroke="${teal}"/>
        <path d="M548 48 H704" stroke-width="2" stroke="${purple}"/>
        <g text-anchor="middle" font-size="23" font-weight="700">
          <text x="391" y="35" fill="${teal}">${i===1?'Precentral · M1':'Precentral'}</text>
          <text x="626" y="35" fill="${purple}">Postcentral</text>
        </g>
        ${i===1?'<path d="M460 49V82" stroke="#64f2e1" stroke-width="3"/><circle cx="460" cy="166" r="40" fill="url(#mapTurq)"/><path d="M443 182 Q460 203 479 182" stroke="#e1fffa" stroke-width="3" fill="none"/>':''}
        <path d="M509 57V144" stroke="#fff" stroke-width="2.3" stroke-dasharray="5 5"/>
        <path d="M500 65 L509 76 518 65" fill="none" stroke="white" stroke-width="3"/>
      </g>`:`<g class="stripPolarity" text-anchor="middle">
        <g fill="${teal}">
          <text class="mapLabel" x="473" y="23">M1 · Anode</text>
          <path d="M460 69 V86" stroke="${teal}" stroke-width="3"/>
          <circle cx="460" cy="52" r="19"/>
        </g>
        <g fill="${purple}">
          <text class="mapLabel" x="355" y="23">Cathode</text>
          <path d="M360 69 V86" stroke="${purple}" stroke-width="3"/>
          <circle cx="360" cy="52" r="19"/>
        </g>
        <path d="M450 52h20 M460 42v20 M350 52h20" fill="none" stroke="#101626" stroke-width="5" stroke-linecap="round"/>
      </g>`}
      <path d="M787 115 H815 C872 115 830 23 900 23" fill="none" stroke="#7c96ad" stroke-width="11"/>
      <path d="M787 113 H815 C872 113 830 21 900 21" fill="none" stroke="#d4e9fa" stroke-width="2"/>
      <rect x="218" y="86" width="588" height="55" rx="27" fill="url(#housing)" stroke="#b6d7e6" stroke-width="2"/>
      ${[1,2,3,4,5,6].map(n=>'<rect x="'+(146+100*n)+'" y="135" width="28" height="9" rx="3" fill="#d0d8df" stroke="#344558" stroke-width="2"/>').join('')}
      ${motor?`<circle class="motorFlash" cx="460" cy="160" r="66" fill="url(#mapTurq)"/>
        <g fill="none" stroke-linecap="round">
          <use href="#currentArc" stroke="#122131" stroke-width="10"/>
          <use href="#currentArc" stroke="url(#arcColor)" stroke-width="5"/>
          <use id="currentPulse" href="#currentArc" stroke="white" stroke-width="8" stroke-dasharray="17 110"/>
          <path d="M415 183l-12 9 12 9" stroke="#122131" stroke-width="9"/>
          <path d="M415 183l-12 9 12 9" stroke="white" stroke-width="4.5"/>
        </g>
        <path id="fromCortex" d="${cst}" fill="none"/><path id="fromTip" d="${lowerCST}" fill="none"/>
        <g id="cortexSpark"><circle r="42" fill="url(#mapTurq)"/><circle r="7" fill="white"/></g>
        <g id="tipSpark"><circle r="50" fill="url(#mapGold)"/><circle r="9" fill="#fff3bb" stroke="#f69743" stroke-width="2"/></g>
        ${nameTag(650,553,208,'To spinal cord ↓',teal)}
        <path d="M464 596 L478 615 492 596" stroke="#64f2e1" stroke-width="5" fill="none"/>
        <g stroke="${teal}" stroke-width="2" fill="none" class="mapLabel"><path d="M477 582 L532 554 H545"/></g>`:
        `<ellipse id="sensoryGlow" cx="537" cy="178" rx="74" ry="52" fill="url(#mapTurq)"/>
        ${nameTag(645,532,250,'Left S1 · Hand area',purple)}
        <path d="M543 169 Q580 196 760 193 L799 228 V496 L771 529" stroke="#503376" stroke-width="2" fill="none" class="mapLabel" stroke-dasharray="5 5"/>`}
      ${mapping?`<g class="mapLabel" fill="${amber}" font-size="22" font-weight="700">
        <text x="181" y="43">DryTouch</text><text x="181" y="71">10 mA</text>
        <path d="M172 54 H153" stroke="${amber}" stroke-width="2"/>
      </g>
      <g id="instrument">
        <path id="proximalTube" fill="none" stroke="#152838" stroke-width="33" stroke-linecap="round"/>
        <path id="tubeRim" fill="none" stroke="#6e8492" stroke-width="26"/>
        <path id="tubeLight" fill="none" stroke="#bcd0dc" stroke-width="6"/>
        <g id="metalTip">
          <rect x="-13" y="-70" width="26" height="68" rx="5" fill="url(#steel)" stroke="#1a3444" stroke-width="1.8"/>
          <rect x="-15" y="-83" width="30" height="40" rx="4" fill="url(#steel)"/>
          <rect x="-15" y="-68" width="30" height="8" fill="#ffad40"/>
          <ellipse cy="-3" rx="12.5" ry="5" fill="#263444" stroke="#ffce75" stroke-width="3"/>
        </g>
        <g id="tipLight">
          <circle r="35" fill="url(#mapGold)"/>
          <circle id="mapPing" r="9" stroke="#ffce75" stroke-width="3" fill="none"/>
        </g>
        <circle id="pickup" r="9" fill="#fff5cd" stroke="#f6ae47" stroke-width="2" cx="408" cy="350"/>
      </g>
      <g id="mapRuler" fill="none" stroke-width="2.8">
        <path stroke="#222534" stroke-width="5"/><path stroke="#ffcb7c" stroke-dasharray="5 3"/>
        <g id="mapMeasure"><rect x="-54" y="-17" width="108" height="34" rx="13" fill="#191b23"/><text y="7" font-size="20" font-weight="800" fill="#ffc76e" text-anchor="middle"></text></g>
      </g>`:''}
    </svg>`
  }

  function thumb(i){
    if(i===1)return picture('lateral')
    if(i===2)return picture('apb')
    const line=(y,flip,c)=>'<path d="M5 '+y+'h12l4 '+(-flip*3)+' 4 '+(flip*12)+' 5 '+(-flip*19)+' 6 '+(flip*13)+' 7 '+(-flip*3)+'H59" fill="none" stroke="'+c+'" stroke-width="2.4"/>'
    const paths=i===0?line(21,1,teal)+line(43,-1,purple):i===5?line(21,-1,teal)+line(43,-1,amber):
      '<path d="M5 29Q17 17 28 28T59 24V59H5Z" fill="#b1879c"/><path d="M39 21Q33 36 45 63" fill="none" stroke="'+teal+'" stroke-width="4"/><path d="M12 1L'+(i===3?19:30)+' 37" stroke="#b5c9dc" stroke-width="6"/><circle cx="'+(i===3?19:30)+'" cy="37" r="4.8" fill="'+amber+'"/>'
    return '<svg class="mapThumb" viewBox="0 0 64 64" aria-hidden="true">'+paths+'</svg>'
  }
  function plate(){
    return {key:'mapping',N:900,height:650,scale:1,labels:[],focus:state.index>=3?[332,332]:[505,180],caption:'Left hemisphere · Anterior on left'}
  }
  function addProbeControls(el){
    const grip=ui.grip=document.createElement('button')
    grip.type='button'
    grip.className='mapGrip'
    grip.setAttribute('aria-label','Cathodal suction tip. Show pulse settings or drag to change the model gap.')
    grip.setAttribute('aria-controls','probeSettings')
    grip.setAttribute('aria-describedby','probeSettings')
    grip.setAttribute('aria-expanded','false')
    const card=ui.card=document.createElement('div')
    card.id='probeSettings'
    card.hidden=true
    // 8 drawing units per millisecond, onset to onset.
    card.innerHTML=`<b>Cathodal <span>10 mA</span></b>
      <svg aria-hidden="true" viewBox="0 0 148 20" fill="none" stroke="currentColor" stroke-width="1.7">
        <path d="M0 3 H8v14h4V3 H40v14h4V3 H72v14h4V3 H104v14h4V3 H136v14h4V3 H148"/>
      </svg>
      <div>Pulse width <strong>500 µs</strong></div>
      <div>Train <strong>5 pulses</strong></div>
      <div>ISI <strong>4 ms</strong></div>`
    el.append(grip,card)
    let pinned=false,dragged=false
    function reveal(show){
      card.hidden=!show
      grip.setAttribute('aria-expanded',String(show))
      if(show)positionTip()
    }
    ui.dismiss=grip.onblur=()=>{pinned=false;reveal(false)}
    grip.onpointerenter=e=>{if(e.pointerType!=='touch')reveal(true)}
    grip.onpointerleave=()=>{if(!pinned&&!grip.matches(':focus-visible'))reveal(false)}
    grip.onfocus=()=>{if(grip.matches(':focus-visible'))reveal(true)}
    grip.onclick=e=>{
      if(dragged&&e.detail)return
      stop()
      pinned=!pinned
      reveal(pinned)
    }
    // The range input provides the same movement from the keyboard.
    grip.onpointerdown=e=>{
      if(e.button!==0)return
      e.stopPropagation()
      grip.focus({preventScroll:true})
      grip.setPointerCapture(e.pointerId)
      const startX=e.clientX,original=gap
      dragged=false
      stop()
      grip.onpointermove=event=>{
        if(!grip.hasPointerCapture(event.pointerId))return
        const dx=event.clientX-startX
        if(!dragged&&Math.abs(dx)<3)return
        dragged=true
        explore(clamp(original-dx/(unit*camera.z*10),6,20))
      }
    }
  }
  // Keep text at screen size as the plate zooms. Use the upper left on
  // narrow screens where a full card beside the tip would cover the ruler.
  function positionTip(X,Y,S){
    if(!ui.grip)return
    if(S){
      ui.viewport={X,Y,S}
      ui.grip.style.setProperty('--hit',Math.max(76,44/S)+'px')
      ui.grip.style.setProperty('--disc',Math.max(34,18/S)+'px')
    }
    const {card,viewport}=ui
    if(card.hidden||!viewport)return
    const scale=viewport.S,x=viewport.X+(400-10*gap)*scale,y=viewport.Y+350*scale
    const space=Math.max(22,24*scale+9)
    const left=x-space-card.offsetWidth
    const above=y-space-card.offsetHeight
    let top=y-card.offsetHeight/2
    if(left<6)top=above>=42||y-46>h-y-5?above:y+space
    card.style.transform='translate('+((clamp(left,6,w-card.offsetWidth-6)-viewport.X)/scale)+'px,'+
      ((clamp(top,46,h-card.offsetHeight-5)-viewport.Y)/scale)+'px) scale('+(1/scale)+')'
  }
  function draw(){
    const i=state.index
    const el=document.createElement('div')
    el.className='plate mapPlate'
    el.innerHTML='<div class="mapSection"></div>'+anatomy(i)+
      [1,2,3,4,5,6].map(n=>{
        const interactive=i<2,tag=interactive?'button':'span'
        return '<'+tag+' class="mapPad p'+n+'" style="left:'+(160+n*100)+'px" data-contact="'+n+'" '+
          (interactive?'aria-label="Compare strip contact '+n+'"':'aria-hidden="true"')+'>'+n+'</'+tag+'>'
      }).join('')
    ui={el,sweeps:$$('.mapSweep'),glow:el.querySelector('#sensoryGlow')}
    if(i<2){
      el.querySelectorAll('button').forEach(b=>b.onclick=()=>{stop();inspect(+b.dataset.contact)})
      inspect(selected)
      el.querySelector('.p'+selected).setAttribute('aria-pressed','true')
    }else{
      const get=sel=>el.querySelector(sel)
      ui.flash=get('.motorFlash');ui.current=get('#currentPulse')
      paths=[['#fromCortex','#cortexSpark'],['#fromTip','#tipSpark']].map(([id,particle])=>({line:get(id),particle:get(particle)}))
      if(i>=3){
        addProbeControls(el)
        ui.pickup=get('#pickup')
        ui.cavity=get('#mapCavity')
        ui.tubes=['#proximalTube','#tubeRim','#tubeLight'].map(get)
        ui.tip=get('#metalTip');ui.tipLight=get('#tipLight')
        ui.ping=get('#mapPing');ui.measure=get('#mapMeasure')
        ui.ruler=el.querySelectorAll('#mapRuler path')
        setGap(gap)
      }
    }
    return el
  }

  // The tip moves along the illustrated cavity wall. Only this marked axis
  // uses 10 drawing units per model millimetre. No real tissue is measured.
  function explore(distance){
    stop();manual=true;state.completed=false;state.elapsed=0
    setGap(distance)
    updatePlay()
  }
  function setGap(distance){
    gap=Math.round(distance*10)/10
    const x=400-10*gap,y=350,on=gap<=10,mm=gap.toFixed(1)+' mm'
    const label=gap%1===0?gap+' mm':mm
    $('#probeGap').value=gap
    $('#probeGap').setAttribute('aria-valuetext',label+' model gap')
    $('#modelGap').textContent=mm
    ui.grip.style.left=x+'px'
    positionTip()
    ui.cavity.setAttribute('d','M153 138 C163 200 164 234 145 292 Q119 369 182 391 C'+(x-24)+' 396 '+x+' 372 '+x+' 350 C'+x+' 311 '+Math.max(x,230)+' 255 232 136 Q202 132 153 138Z')
    const angle=Math.atan2(x-185,195)
    const rotation=-angle*180/Math.PI
    const a=x-Math.sin(angle)*65,b=y-Math.cos(angle)*65
    for(const t of ui.tubes)t.setAttribute('d','M118 -12 Q143 63 185 155 L'+a+' '+b)
    ui.tip.setAttribute('transform','translate('+x+' '+y+') rotate('+rotation+')')
    ui.tipLight.setAttribute('transform','translate('+x+' '+y+')')
    ui.ruler.forEach(el=>el.setAttribute('d','M'+x+' 351H400 M400 341V361 M'+x+' 343v16'))
    ui.measure.setAttribute('transform','translate('+((x+400)/2)+' 385)')
    ui.measure.querySelector('text').textContent=label
    if(ui.positive!==on){
      ui.positive=on
      $('.mapMotor.probe').classList.toggle('evoked',on)
      $('#probeStatus').textContent=on?'CMAP present':'No response'
      paths[1].particle.style.visibility=on?'visible':'hidden'
      ui.el.classList.toggle('recruited',on)
    }
    if(manual){
      $('#title').textContent=on?'Two responses':'Cortical only'
      $('#description').textContent=on?'Both stimuli evoke a right APB response. At 10 mA, the suction tip now recruits motor fibers in this model.':
        'The cortical response persists. The suction probe evokes no hand response here. A silent probe cannot establish a safe margin.'
    }
  }
  function advance(f){
    const i=state.index
    if(i<3||i===5)return
    const amount=Math.min(1,Math.max(0,(f-.08)/.84))
    const from=i===3?19:15,to=i===3?15:10
    const d=from+(to-from)*(.5-.5*Math.cos(Math.PI*amount))
    if(!manual&&Math.round(d*10)!==Math.round(gap*10))setGap(d)
  }
  function animate(t){
    const p=t%1,i=state.index
    const f=(p+.5)%1
    const flash=n=>.18+.82*Math.exp(-((n-.12)**2)/.006)
    ui.sweeps.forEach((s,j)=>{
      const phase=i>=3&&j===1?f:p
      s.setAttribute('x',400*phase)
      s.style.opacity=reduce.matches?0:.69
    })
    if(i<2){
      ui.glow.style.opacity=.26+.72*Math.exp(-((p-.4)**2)/.006)
      return
    }
    ui.flash.style.opacity=flash(p)
    // Conventional current between the two strip contacts, separate from the CST volley.
    ui.current.style.opacity=p<.18?Math.sin(p/.18*Math.PI):0
    ui.current.setAttribute('stroke-dashoffset',17-117*Math.min(p/.18,1))
    if(i>=3){
      ui.ping.setAttribute('r',8+44*f)
      ui.ping.style.opacity=1-f
      ui.tipLight.style.opacity=.6+.4*flash(f)
      ui.pickup.style.opacity=ui.positive&&f<.15?Math.sin(Math.PI*f/.15):0
    }
    paths.forEach(({line,particle},j)=>{
      if(j&&!ui.positive){particle.style.opacity=0;return}
      const phase=j?f:p
      const a=clamp((phase-(j?.15:.1))/(j?.31:.39),0,1)
      const pos=line.getPointAtLength(a*(paths[j].length??=line.getTotalLength()))
      particle.setAttribute('transform','translate('+pos.x+' '+pos.y+')')
      particle.style.opacity=Math.sin(a*Math.PI)**.4
    })
  }
  return {lessons,references,reader,plate,thumb,draw,panel,animate,advance,durations,positionTip,dismissTip:()=>ui.dismiss?.(),get manual(){return manual}}
})()
