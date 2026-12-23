// Motor anatomy and TcMEP recordings use distinct landmarks and independent time scales.
const motorReferences = {
  tract: ['UTHealth Houston · Corticospinal pathway','Neuroanatomy Online, Lab 6 · Origins, internal capsule, cerebral peduncles, pyramids and spinal targets','https://nba.uth.tmc.edu/neuroanatomy/L6/Lab06p32_index.html'],
  m1: ['Purves et al. · Primary motor cortex','Neuroscience, 2nd edition · Upper motor neurons and the organization of movement','https://www.ncbi.nlm.nih.gov/books/NBK10962/'],
  cross: ['UTHealth Houston · Medulla','Neuroanatomy Online, Lab 6 · Descending pathways through the pyramidal decussation','https://nba.uth.tmc.edu/neuroanatomy/L6/Lab06p07_index.html'],
  pyramid: ['Bergman, Afifi & Heidger · Atlas of Microscopic Anatomy','Plate 17.324 · Human medulla at the pyramidal decussation','https://www.anatomyatlases.org/MicroscopicAnatomy/Section17/Plate17324.shtml'],
  spinal: ['UTHealth Houston · Spinal cord','Neuroanatomy Online, Lab 6 · Lateral corticospinal tract and spinal targets','https://nba.uth.tmc.edu/neuroanatomy/L6/Lab06p09_index.html'],
  lcst: ['Brain · Corticospinal fiber organization','Primate tract tracing · Intermingling of limb fibers in the pyramids, crossing and lateral tract','https://pmc.ncbi.nlm.nih.gov/articles/PMC10411942/'],
  unit: ['Purves et al. · The motor unit','Neuroscience, 2nd edition · Alpha motor neurons and their muscle fibers','https://www.ncbi.nlm.nih.gov/books/NBK10874/'],
  apb: ['StatPearls · Hand compartments','Thenar muscles, median nerve and segmental contributions','https://www.ncbi.nlm.nih.gov/books/NBK532942/'],
  ta: ['StatPearls · Tibialis anterior muscles','Deep fibular nerve and ankle dorsiflexion','https://www.ncbi.nlm.nih.gov/books/NBK513304/'],
  nmj: ['StatPearls · Neuromuscular junction','Acetylcholine release, motor end plate and muscle activation','https://www.ncbi.nlm.nih.gov/books/NBK470413/'],
  myelin: references.node,
  asnm: ['MacDonald et al. · ASNM position statement, 2013','Intraoperative motor evoked potential monitoring, sections 3–5 · D-waves, muscle responses, anesthesia and physiologic effects','https://asnm.org/wp-content/uploads/2023/05/Intraoperative_Motor_Evoked_.pdf'],
  acns: ['Legatt et al. · ACNS guideline, 2016','Transcranial electrical stimulation motor evoked potential monitoring · Physiology, recording and interpretation','https://www.acns.org/UserFiles/file/ACNS_Guideline___Transcranial_Electrical.9_v1.pdf'],
  examples: ['Clinical Neurophysiology · Upper and lower extremity recordings','Examples of APB and tibialis anterior as paired intraoperative recording targets','https://pubmed.ncbi.nlm.nih.gov/23735307/']
};
function motorLessons(leg,monitor,blocked){
  const muscle=leg?'tibialis anterior':'abductor pollicis brevis';
  const abbr=leg?'TA':'APB',part=leg?'leg':'hand',site=leg?'front of the shin':'base of the thumb';
  const levels=leg?'L4–L5':'C8–T1',nerve=leg?'deep fibular nerve':'median nerve',ref=leg?'ta':'apb';
  const peripheral=leg?'After leaving the lumbosacral plexus, the axons travel in the sciatic nerve, its common fibular division and then the deep fibular nerve. The tibialis anterior lifts the foot at the ankle.':'After passing through the brachial plexus, the axons travel in the median nerve and usually reach the muscle through its recurrent thenar branch. The abductor pollicis brevis lifts the thumb away from the plane of the palm.';
  const summary='The muscle response depends on the entire chain from descending axons to muscle fibers. Anesthesia, neuromuscular blockade, physiology and recording conditions can all change it. A change alone cannot identify the site or cause.';
  const block='This simulation blocks transmission at the neuromuscular junction. The repeat muscle response disappears. The baseline stays visible for comparison and the separate spinal D-wave persists.';
  if(monitor)return [
    ['Stimulus','stim','Transcranial stimulation','Electrical pulse train',
      'Scalp electrodes deliver a brief train of pulses. The resulting descending volleys can recruit spinal motor neurons and evoke a response in the right '+muscle+'.',
      'TcMEP stands for transcranial motor evoked potential. This example uses electrical stimulation. It follows one crossed projection from the left hemisphere. The stimulus can recruit deep axons or both hemispheres, depending on electrode configuration and intensity.',
      'The pulses and scalp contacts illustrate the principle. Their number, location and spacing are schematic. The D-wave comparison below represents a separate single-pulse recording.', ['asnm','acns','examples']],
    ['D-wave','dWave','Spinal recording','Direct volley',
      'An epidural electrode can record the D-wave from directly activated corticospinal axons. This separate recording samples the descending volley before the muscle response.',
      'A single stimulus often suffices to elicit a D-wave. Later indirect volleys, called I-waves, depend on cortical synaptic circuits and are particularly sensitive to anesthesia.',
      'The cervical D-wave shown here samples a population of descending axons and cannot isolate one muscle. Its timing depends on recording level. Neuromuscular block acts downstream of this recording.', ['asnm','acns']],
    ['Recruitment','alpha','Spinal recruitment','Motor neuron firing',
      'Successive excitatory inputs can add together at a spinal motor neuron. If they reach threshold, its axon carries an impulse toward the muscle.',
      'Anesthesia can reduce indirect volleys and lower motor neuron excitability. Stimulation with a train can still produce enough temporal summation to recruit some motor units.',
      'The population that reaches threshold can vary from one train to the next. Even with stable stimulation, individual muscle recordings may differ in size and shape.', ['asnm','acns','unit']],
    ['Junction','nmj','Neuromuscular transmission','Motor end plate',
      blocked?'Complete neuromuscular block prevents an impulse from triggering a muscle action potential. The descending volley still reaches the spinal recording site.':'The motor axon releases acetylcholine at the end plate. Enable full neuromuscular block to see what changes in the muscle and spinal recordings.',
      block,summary,['nmj','asnm','acns']],
    ['Muscle MEP',ref,'Muscle recording',abbr+' response',
      blocked?'The repeat '+abbr+' trace is silent under full block. The separate D-wave is preserved because it measures descending activity above the neuromuscular junction.':'Electrodes over the right '+muscle+' ('+abbr+') record a compound muscle response. Compare the two single sweeps to see trial-to-trial variation.',
      'The electrical signal reflects action potentials in recruited muscle fibers. It does not measure the force of contraction. Here the recording site is at the '+site+'.',
      summary,[ref,'examples','asnm','acns']]
  ];
  return [
    ['Overview','motorOverview','Descending motor pathway','Corticospinal<br> Tract',
      'Follow a motor signal from the left cerebral cortex to the right '+part+'. The corticospinal tract carries commands to spinal circuits that control voluntary movement.',
      'The highlighted fibers cross in the lower medulla. The right lateral corticospinal tract then carries their signals down to the spinal gray matter. A lower motor neuron sends its own axon to the muscle.',
      'The posterior overview projects deep structures through the brain and spinal cord. The tour follows one representative pathway to the '+muscle+'. In TcMEP Monitor, electrical stimulation recruits many axons and may activate both sides.', ['tract','m1','asnm']],
    ['Motor cortex',leg?'m1Leg':'m1Hand','01   /   Motor cortex',leg?'Leg area of M1':'Hand area of M1',
      leg?'The left primary motor cortex (M1) represents the right leg on the medial surface, in the anterior part of the paracentral lobule.':'The left primary motor cortex (M1) represents the right hand on the lateral precentral gyrus, just in front of the central sulcus.',
      'Large pyramidal neurons in cortical layer V send axons toward the spinal cord. The corticospinal tract also receives fibers from premotor, supplementary motor and somatosensory areas.',
      'The colored region shows an approximate motor territory. Individual movements draw on overlapping networks. This is the '+(leg?'inner surface of the left hemisphere with the frontal lobe on the right.':'outer surface of the left hemisphere with the frontal lobe on the left.'),['m1','tract']],
    ['Capsule','capsule','02   /   Upper motor neuron','Internal capsule',
      'Motor fibers converge in the corona radiata and descend through the posterior limb of the left internal capsule, between the thalamus and the lentiform nucleus.',
      'The internal capsule packs many long axons into a narrow band of white matter. The corticospinal fibers pass beside the thalamus without a thalamic relay.',
      'The coronal plane shows the pathway from behind. The line projects fibers from the '+part+' area into the same section to make their route visible.', ['tract','m1']],
    ['Brainstem','ventralStem','03   /   Upper motor neuron','Brainstem descent',
      'Fibers enter the left cerebral peduncle, split into bundles in the ventral pons, then gather in the left medullary pyramid.',
      'This view looks at the front of the brainstem. Anatomical left appears on your right. The descending fibers run through the crus cerebri, the ventral part of the cerebral peduncle.',
      'The axons remain on the left as they travel through the pons and most of the medulla. The pyramid lies near the midline, medial to the olive.', ['tract','cross']],
    ['Crossing','pyramids','04   /   Upper motor neuron','Pyramidal crossing',
      'Most corticospinal axons cross in the caudal medulla. Here, fibers leave the left pyramid and enter the right lateral corticospinal tract.',
      'The pyramidal decussation lies below the sensory decussation shown in the SSEP pathway. The corticospinal axon continues across the midline without a synapse.',
      'The view is from above, with dorsal at the top. A smaller proportion of fibers remain uncrossed at this level. The illustration follows the crossed lateral pathway.', ['pyramid','cross','tract']],
    ['Spinal cord','lcst','05   /   Upper motor neuron','Lateral tract',
      'The right lateral corticospinal tract descends in white matter beside the dorsal horn. '+(leg?'These leg fibers pass through the cervical and thoracic cord toward the lumbar enlargement.':'These hand fibers descend toward the lower cervical and upper thoracic motor pools.'),
      'The section is through the cervical cord. The axons run away from you. The dorsal columns, highlighted in the SSEP view, lie closer to the posterior midline.',
      'The diagram uses the same lateral tract territory for both targets. Primate tracing studies show extensive intermingling of arm and leg fibers, so a sharp boundary would be misleading.', ['spinal','lcst','tract']],
    ['Ventral horn','ventral','06   /   Spinal circuits','Ventral horn',
      'Descending input reaches right spinal motor neurons supplying the '+muscle+' at roughly '+levels+'. Their axons leave through ventral roots.',
      'One route through a spinal interneuron is shown. Corticospinal fibers can also contact motor neurons directly, particularly those controlling fine finger movements.',
      'The segment labels describe typical root contributions, not vertebral levels. Motor axons bypass the sensory dorsal root ganglion and join the mixed spinal nerve.', ['spinal','unit',ref]],
    ['Motor neuron','alpha','07   /   Lower motor neuron','Alpha motor neuron',
      'The cell body and dendrites integrate many inputs. When threshold is reached, an action potential travels down the motor axon toward the right '+part+'.',
      'One alpha motor neuron and all the skeletal muscle fibers it innervates form a motor unit. A muscle contains many such units.',
      'The lower motor neuron is the link between the spinal network and skeletal muscle. During TcMEP monitoring, the number of motor units recruited can change from trial to trial.', ['unit','asnm']],
    ['Motor axon','motorAxon','08   /   Lower motor neuron',leg?'Deep fibular nerve':'Median nerve',
      'The motor axon travels in the '+nerve+'. Its myelin speeds conduction as the action potential regenerates at successive nodes of Ranvier.',
      peripheral,'The moving light represents conduction toward the muscle. The view magnifies a single peripheral axon from a nerve that carries many fibers.', [ref,'myelin']],
    ['Junction','nmj','09   /   Neuromuscular junction','Motor end plate',
      'At the nerve terminal, an arriving impulse triggers acetylcholine release. The transmitter activates receptors on the muscle end plate.',
      'When depolarization reaches threshold, a muscle action potential propagates along the muscle membrane. The animation shows this electrical event spreading from the junction.',
      'Neuromuscular blocking drugs can prevent that response even if descending axons conduct normally. Try the block simulation in TcMEP Monitor.', ['nmj','asnm']],
    ['Muscle',ref,'10   /   Muscle response',leg?'Tibialis anterior':'Abductor pollicis brevis',
      'The right '+muscle+' ('+abbr+') '+(leg?'lifts the foot at the ankle.':'moves the thumb away from the palm.')+' Recording electrodes at the '+site+' can detect its electrical response.',
      peripheral,summary,[ref,'asnm','examples']]
  ];
}

// Like the sensory plates, coordinates are native illustration pixels.
// In the anterior brainstem view the patient's left is on the viewer's right.
const motorInks=['#d5e1ec','#ff795d','#4be1ff','#ffd062'];
Object.assign(pictures,{
  motorOverview:pictures.overview,stim:pictures.overview,
  m1Hand:pictures.lateral,m1Leg:pictures.medial,
  capsule:pictures.thalamus,
  ventralStem:['motor',0,.89,'','Brainstem · Anterior view'],
  pyramids:['pyramids',null,1.02,'','Pyramidal decussation · Dorsal up'],
  lcst:pictures.cord,dWave:pictures.cord,
  ventral:['ventral',null,1.14,'','Spinal roots · Dorsal up'],
  alpha:['motor',3,.9,'fade','Ventral horn · Motor neuron'],
  motorAxon:pictures.axon,
  nmj:['motor',2,.95,'fade','Neuromuscular junction'],
  apb:['limbs',0,.87,'apb','Right hand · Palmar view'],
  ta:['motor',1,.93,'shin','Right leg · Anterior view']
});
function motorPlate(key,leg,monitor,blocked){
  const [file,,scale,style,caption]=pictures[key];
  const N=file==='dorsal'?1254:['pyramids','ventral'].includes(file)?1000:627;
  const p={key,N,scale,style,caption,blocked,paths:[],labels:[],blobs:[],hotspots:[],areas:[],focus:[N/2,N/2]};
  const label=(...a)=>p.labels.push(a),path=(...a)=>p.paths.push(a),spot=(...a)=>p.hotspots.push(a);
  const glow=(...a)=>p.blobs.push(a),area=(...a)=>p.areas.push(a);
  const onset=leg?[599,101]:[407,161];
  switch(key){
    case 'motorOverview':
    case 'stim':{
      p.hero=true;
      const stimulation=key==='stim';
      const upper=leg?'M599 101 C587 189 513 213 519 302 Q524 375 580 427':'M407 161 C427 231 494 207 511 300 Q523 370 580 427';
      const brainstem=' C601 475 596 555 607 607 C612 640 616 659 628 675 S650 694 652 744';
      const stop=leg?' L652 1121':' C653 800 648 879 646 946 L643 982';
      path(1,upper+brainstem+(stimulation?' L650 883':stop),12);
      if(!leg&&!stimulation){
        path(2,'M643 982 C663 1018 703 1038 738 1054 S796 1088 862 1110',11);
        spot(643,982,2,11);glow(643,982,2,37,41);
        p.times=[0,.79,1];
      }
      const start=leg?553:357;
      for(let i=0;i<7;i++){
        const x=start+i*14,y=(leg?76:122)+Math.abs(i-3)*10;
        area(1,'M'+x+' '+y+' Q'+(leg?577:412)+' '+(leg?172:211)+' '+(leg?531:485)+' '+(leg?244:240),3.2);
      }
      glow(...onset,1,85,66);spot(...onset,1,14);p.focus=[627,673];
      if(stimulation){
        p.contacts=[[455,45,-17],[799,45,17]];
        label(455,45,-1,.13,'Scalp contacts','Schematic pair',0);
        label(...onset,1,.25,'Motor region','Left hemisphere',1);
        label(542,382,-1,.52,'Corticospinal axons','',1);
        label(652,787,1,.703,'Spinal volley','Descending activity',1);
        p.focus=onset;
      }else{
        label(...onset,-1,.14,'Motor cortex','Left M1',1,1);
        label(leg?521:515,322,1,.25,'Internal capsule','Posterior limb',1,2);
        label(603,561,-1,.44,'Medullary pyramid','Left side',1,3);
        label(628,675,1,.538,'Pyramidal crossing','Caudal medulla',1,4);
        label(652,795,-1,.703,'Lateral tract','Right spinal cord',1,5);
        label(leg?652:702,leg?977:1035,1,.80,leg?'To right leg':'To right hand',leg?'Toward lumbar cord':'Motor axon',leg?1:2,leg?6:8);
      }
      break;
    }
    case 'm1Hand':
      area(1,'M307 79 Q326 61 334 80 C319 128 286 118 271 182 Q261 208 240 206 C219 198 234 172 245 155 Q254 134 284 112Z',0);
      spot(276,143,1,10);glow(276,143,1,53,76);p.focus=[276,143];
      label(276,143,-1,.18,'Hand area','Left M1',1);
      label(296,143,1,.24,'Central sulcus','',0);
      label(250,172,-1,.51,'Precentral gyrus','',1);
      label(451,450,1,.742,'Cerebellum','',0);
      break;
    case 'm1Leg':
      area(1,'M330 53 C348 41 378 52 392 60 Q404 74 391 113 L337 104 Q323 88 330 53Z',0);
      spot(357,77,1,9);glow(357,77,1,51,48);p.focus=[357,77];
      label(357,77,1,.195,'Leg area','Left medial M1',1);
      label(342,98,-1,.25,'Paracentral lobule','Anterior part',1);
      label(353,200,1,.46,'Corpus callosum','',0);
      label(145,438,-1,.74,'Cerebellum','',0);
      break;
    case 'capsule':
      path(1,leg?'M286 76 C241 155 169 209 211 326 Q216 376 279 467':'M109 153 C162 203 194 248 211 326 Q216 376 279 467',7);
      glow(211,326,1,20,41);p.focus=[211,326];
      label(leg?223:163,leg?183:215,-1,.22,'Corona radiata','',1);
      label(211,326,-1,.53,'Internal capsule','Posterior limb',1);
      label(275,356,1,.396,'Thalamus','',0);
      label(271,456,1,.744,'To midbrain','',1,3);
      break;
    case 'ventralStem':
      path(1,'M379 47 Q387 85 375 145 C363 205 373 259 345 316 Q330 377 325 499',8);
      for(let i=-2;i<3;i++)area(1,'M375 138 C'+(370+i*24)+' 171 '+(356+i*16)+' 282 345 316',2.6);
      label(381,82,1,.217,'Cerebral peduncle','Left crus cerebri',1);
      label(366,211,-1,.32,'Pons','Ventral bundles',1);
      label(329,403,-1,.68,'Pyramid','Left medulla',1);
      label(386,413,1,.69,'Olive','',0);
      p.focus=[337,353];break;
    case 'pyramids':
      path(1,'M397 733 C428 693 455 644 500 610 C547 574 615 551 686 514',13);
      glow(397,733,1,54,53);glow(686,514,1,52,54);
      label(397,733,-1,.764,'Left pyramid','',1,3);
      label(500,610,-1,.405,'Motor crossing','',1);
      label(686,514,1,.64,'Right lateral tract','Emerging fibers',1,5);
      label(624,308,1,.246,'Dorsal column','',0);
      p.focus=[500,610];break;
    case 'dWave':
    case 'lcst':
      area(1,'M437 179 Q506 191 520 264 Q502 295 442 290 C414 297 391 269 424 233Z',0);
      spot(460,243,1,9);glow(460,243,1,67,64);
      label(460,243,1,.285,'Lateral CST','Right side',1);
      label(431,375,1,.722,'Ventral horn','',0,6);
      label(245,191,-1,.315,'Dorsal column','',0);
      label(220,373,-1,.73,'Gray matter','',0);
      if(key==='dWave'){
        p.electrode=true;
        label(318,91,-1,.188,'Epidural contact','Schematic',0);
        p.labels.splice(2,1);
      }
      p.focus=[451,235];break;
    case 'ventral':
      path(1,'M671 444 C666 473 620 472 594 502 C578 522 603 539 609 566',7);
      path(2,'M609 566 C620 598 624 638 645 662 C665 688 709 690 748 669 C807 637 850 564 907 540 C932 530 952 532 977 532',7);
      p.times=[0,.4,1];spot(594,502,1,9);spot(609,566,2,11);glow(609,566,2,40,40);
      label(594,502,-1,.302,'Interneuron','One possible route',1);
      label(609,566,-1,.791,'Motor neuron',leg?'L4–L5':'C8–T1',2,7);
      label(833,420,1,.204,'Sensory ganglion','',0);
      label(825,601,1,.79,'Ventral root','Motor output',2);
      p.focus=[644,524];break;
    case 'alpha':
      path(2,'M297 291 C306 330 302 346 307 375 S321 405 318 435 Q315 492 309 511 T298 563 L297 602',5);
      glow(297,239,2,99,83);spot(300,293,2,6);
      label(193,137,-1,.20,'Dendrites','Synaptic inputs',0);
      label(281,219,1,.29,'Cell body','Alpha motor neuron',2);
      label(305,349,-1,.657,'Motor axon','',2,8);
      label(316,470,1,.751,'Myelin','',0);
      p.focus=[298,289];break;
    case 'motorAxon':
      path(2,'M55 48 Q111 132 158 165 Q236 240 314 301 Q351 327 418 399 Q478 453 568 532',4);
      for (const [x,y] of [[158,165],[314,301],[470,449]])spot(x,y,2,7);
      label(158,165,-1,.33,'Node of Ranvier','',2);
      label(263,216,1,.25,'Myelin sheath','Schwann cell',0);
      label(469,445,-1,.74,'Motor axon','Toward muscle ↘',2,9);
      break;
    case 'nmj':
      path(2,'M315 46 Q298 93 291 141 Q292 179 294 220 C296 261 357 283 355 337',5);
      area(2,'M294 220 C269 280 238 288 218 345 M303 244 Q345 298 423 302 Q452 308 458 340',2.8);
      p.times=[0,.52];p.blocked=blocked;
      label(294,128,-1,.23,'Motor axon','',2);
      label(356,344,1,.339,'Nerve terminal','',2);
      label(222,362,-1,.719,'Motor end plate','',blocked?0:3);
      label(432,451,1,.795,'Muscle fiber',blocked?'Transmission blocked':'',blocked?0:3);
      glow(355,335,2,44,32);p.focus=[334,350];break;
    case 'apb':
      // Mirrored palmar illustration. The overlay is already in anatomical right-hand coordinates.
      path(2,'M354 559 Q332 458 329 423 C328 389 326 359 346 345 Q366 336 396 366',4.3);
      label(334,468,-1,.78,'Median nerve','',2);
      label(351,344,-1,.445,'Recurrent branch','Thenar muscles',2);
      label(407,366,1,.496,'APB','Thumb abduction',blocked?0:3);
      if(!blocked){glow(407,366,3,69,54);spot(407,366,3,8)}
      p.focus=[394,365];if(monitor)p.contacts=[[388,384,25],[431,347,25]];break;
    case 'ta':
      path(2,'M266 122 C263 150 272 166 279 189 L291 215',4);
      label(272,169,-1,.30,'Deep fibular nerve','Motor branch',2);
      label(295,217,-1,.595,'Tibialis anterior','Dorsiflexion',blocked?0:3);
      label(332,212,1,.36,'Tibia','',0);
      label(315,364,1,.742,'Tendon','',0);
      if(!blocked){glow(296,214,3,35,118);spot(296,214,3,6)}
      p.focus=[296,224];if(monitor)p.contacts=[[290,187,-8],[298,241,-8]];break;
    default:throw Error('Unknown motor illustration: '+key);
  }
  return p;
}

// Recording examples are independent of the slow animation clock. No patient data.
function motorTraces(leg,blocked){
  const code=leg?'TA':'APB';
  const start=leg?36:25;
  const bell=(t,at,width)=>Math.exp(-.5*((t-at)/width)**2);
  const cmep=(t,repeat)=>{
    if(repeat&&blocked)return 0;
    const d=t-start-(repeat?.9:0);
    return 2.8*bell(d,.6,.42)-9.4*bell(d,2.2,.79)+
      (repeat?6.6:10)*bell(d,4.5,1.03)-(repeat?8:5.8)*bell(d,7.4,1.2)+
      3.5*bell(d,11,1.4)-2.7*bell(d,15,2)+1.1*bell(d,20,2.5);
  };
  function trace(i,name,value,duration,mark,color){
    let d='';
    for(let x=0;x<=360;x++)d+=(x?'L':'M')+x+' '+(13+value(x*duration/360)).toFixed(2);
    return '<button class="channel" data-peak="'+i+'" style="--trace:'+color+'"><span>'+name+'</span>'+
    '<svg viewBox="0 0 360 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 13h360" stroke="#ffffff25"/>'+
    '<path d="'+d+'" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="1.55" fill="none"/></svg><b>'+mark+'</b></button>';
  }
  return '<div class="chartnote">Synthetic sweeps <span>'+code+' · 0–80 ms</span></div>'+
    trace(0,'Stimulus',t=>-11*[1,4,7,10,13].reduce((v,k)=>v+bell(t,k,.145),0),80,'Train','#ff967e')+
    trace(4,'Baseline',t=>cmep(t,false),80,code,'#6de4ec')+
    trace(4,'Repeat',t=>cmep(t,true),80,code,blocked?'#ff997e':'#6de4ec')+
    '<div class="chartnote sub">Single pulse <span>Spinal · 0–12 ms</span></div>'+
    trace(1,'D-wave',t=>3.8*bell(t,3.3,.18)-10*bell(t,3.82,.19)+6.1*bell(t,4.39,.33)-1.5*bell(t,5.19,.45),12,'Cord','#c7b2ff')+
    '<label class="blockSwitch"><input type="checkbox" id="block" '+(blocked?'checked':'')+'><span>Full neuromuscular block</span></label>';
}
function motorExtra(p,g){
  let s='';
  if(p.contacts){
    for(const [x,y,angle] of p.contacts){
      const r=p.hero?19:9;
      s+='<g transform="translate('+x+' '+y+') rotate('+angle+')">'+
      '<circle r="'+(r*2.7)+'" class="contactLight" fill="'+g(p.hero?1:3)+'"/>'+
      '<ellipse rx="'+(r*1.25)+'" ry="'+(r*.77)+'" fill="#10202a" stroke="#e3eff6" stroke-width="'+(r*.13)+'"/>'+
      '<ellipse rx="'+(r*.7)+'" ry="'+(r*.40)+'" fill="#e6f6ff"/></g>';
    }
  }
  if(p.electrode)s+='<path d="M220 114Q275 94 317 107Q364 94 412 114" fill="none" stroke="#a9bed8" stroke-opacity=".75" stroke-width="2.5"/>'+
    '<rect x="291" y="83" width="52" height="15" rx="6" fill="#102634" stroke="#cadfea" stroke-width="2"/>'+
    '<rect x="296" y="87" width="42" height="7" rx="3" fill="#dacdf3"/>';
  if(p.key==='nmj'){
    for(const x of [91,222,355,453,531])s+='<ellipse class="release" cx="'+x+'" cy="350" rx="37" ry="26" fill="'+g(2)+'"/>';
    if(!p.blocked)s+='<g class="conduction" fill="'+g(3)+'"><ellipse rx="73" ry="106"/><ellipse rx="73" ry="106"/></g>';
  }
  return s;
}
function animateMotor(phase){
  const spike=(center,width)=>Math.exp(-(((phase-center)/width)**2));
  if(plate.key==='nmj'){
    const activity=spike(.55,.09);
    for(const s of motorFx.release)s.style.opacity=activity;
    for(const [i,s] of motorFx.conduction.entries()){
      const f=clamp((phase-.55)/.45,0,1);
      s.setAttribute('cx',315+(i?1:-1)*f*312);
      s.setAttribute('cy',415);
      s.style.opacity=Math.sin(f*Math.PI);
    }
  }
  for(const light of motorFx.contacts){
    light.style.opacity=plate.hero?.2+.8*spike(.085,.055):plate.blocked?0:spike(.9,.09);
  }
}
