// BAER and ABR refer to the same response. The labels below distinguish
// pathway anatomy from proposed contributors to the far-field recording.
const auditoryReferences={
  ear:['NIH · National Institute on Deafness and Other Communication Disorders','How sound passes through the outer, middle and inner ear','https://www.nidcd.nih.gov/health/how-do-we-hear'],
  cochlea:['StatPearls · Inner ear anatomy and cochlear physiology','Frequency mapping, hair cells and the spiral ganglion','https://www.ncbi.nlm.nih.gov/books/NBK538335/'],
  anatomy:['UTHealth Houston · The auditory system','Neuroanatomy Online, Lab 7 · Cochlear nuclei, bilateral projections, midbrain and thalamus','https://nba.uth.tmc.edu/neuroanatomy/L7/Lab07p11_index.html'],
  olive:['UTHealth Houston · Central auditory pathway','Neuroanatomy Online, Lab 7 · Transverse sections through the pons','https://nba.uth.tmc.edu/neuroanatomy/L7/Lab07p15_index.html'],
  cortex:['Gray · Auditory system, pathways and reflexes','UTHealth Houston, Neuroscience Online · Binaural processing and projections to cortex','https://nba.uth.tmc.edu/neuroscience/s2/chapter13.html'],
  node:references.node,
  asnm:['ASNM · Auditory evoked potentials','Position statement on intraoperative monitoring · Sections 1–3, generators and recording methods','https://asnm.org/wp-content/uploads/2023/05/aep.pdf'],
  acns:['ACNS · Guideline 11C','Intraoperative monitoring of auditory evoked potentials, including the IV–V complex','https://www.acns.org/pdf/guidelines/Guideline-11C.pdf'],
  intracranial:['Møller & Jannetta · Human intracranial recordings','Auditory nerve, lower brainstem and the termination of the lateral lemniscus','https://pubmed.ncbi.nlm.nih.gov/6612213/'],
  nuclei:['Click-evoked responses from the cochlear nucleus','Direct recordings in humans and the limits of matching peaks by latency','https://pubmed.ncbi.nlm.nih.gov/7514991/'],
  meg:['Human Brain Mapping · Sources of auditory brainstem responses revisited','Magnetoencephalography and evidence for overlapping generators','https://pmc.ncbi.nlm.nih.gov/articles/PMC6870971/'],
  late:['Waves VI and VII · Lesion study','Evidence for a possible thalamic contribution to late peaks','https://pubmed.ncbi.nlm.nih.gov/40084982/'],
  midbrain:['Møller & Jannetta · Human inferior colliculus recordings','Responses coinciding with later scalp peaks','https://pubmed.ncbi.nlm.nih.gov/6177506/'],
  timing:['British Society of Audiology · Auditory brainstem response testing','Post-newborn and adult responses, peak variability and timing','https://www.thebsa.org.uk/wp-content/uploads/2022/09/ABR-post-newborn-and-Adult.pdf']
};
const auditoryIntro='The brainstem auditory evoked response (BAER), also called the auditory brainstem response (ABR), is a voltage measured between electrodes after a sound. The anatomy tour follows one ear through both sides of the brainstem. The monitor connects scalp peaks to likely contributors. Several regions can be active at once, so a peak alone cannot pinpoint a lesion.';
const auditoryNotes='Select a Roman numeral to explore that peak. The graph shows a simulated average of responses to clicks. Time starts when sound reaches the ear. Vertex positivity points up and amplitude is in arbitrary units. Peak times and intervals illustrate one example. Age, hearing, stimulus and recording conditions affect them. The same trace appears for either ear. These values do not define normal ranges or alarm thresholds.';

function auditoryLessons(left,monitor){
  const side=left?'left':'right',other=left?'right':'left';
  if(monitor)return [
    ['Click','soundClick','Brainstem auditory evoked response','Click response',
      'A click in the '+side+' ear triggers a sequence of tiny electrical responses. Select a peak to see which parts of the pathway may contribute.',
      'Electrodes near the top of the head and the stimulated ear sample the response. Averaging repeated trials brings out activity synchronized to the click. The trace shows one example over ten milliseconds.',
      'Waves I, III and V are often the clearest landmarks. The numbers beneath the trace show elapsed time between these peaks. Insert earphone tubing can add a delay between the electrical trigger and sound reaching the ear.', ['acns','asnm','timing']],
    ['Wave I','waveOne','Distal auditory nerve  /  1.6 ms','Wave I',
      'The first peak reflects synchronized firing in the '+side+' cochlear nerve, close to the cochlea. The hair cells have already converted motion into a neural signal.',
      'The distal myelinated fibers of cranial nerve VIII generate a compound action potential. A recording near the cochlea can detect this volley as N1. Recording geometry affects the polarity and amplitude.',
      'An earlier cochlear microphonic reflects hair cell activity and can reverse with click polarity. It has a different source from the nerve volley that produces wave I.', ['asnm','intracranial','cochlea']],
    ['Wave II','waveTwo','Proximal auditory nerve  /  2.7 ms','Wave II',
      'The second peak is associated with the proximal '+side+' auditory nerve near its entry into the brainstem. Nearby cochlear nuclear activity may overlap.',
      'A volley moving through a change in tissue conductivity can produce a scalp potential whose apparent source stays fixed. That makes a simple match to one local electrode unreliable.',
      'Human recordings support an auditory nerve contribution. Wave II can be difficult to distinguish even when waves I, III and V are clear.', ['asnm','intracranial','meg']],
    ['Wave III','waveThree','Lower brainstem  /  3.7 ms','Wave III',
      'The '+side+' cochlear nuclear complex and its outgoing fibers are leading candidates for wave III. Several lower brainstem sources may contribute.',
      'The auditory nerve branches to the dorsal and ventral cochlear nuclei on the stimulated side. Activity there overlaps in time with activity in other structures. Direct human recordings have not consistently matched the positive peak to a single nucleus.',
      'In this trace, 2.1 ms elapse between waves I and III. This interval samples conduction through the auditory nerve and into the lower brainstem.', ['asnm','nuclei','anatomy','meg']],
    ['Wave IV','waveFour','Pontine pathways  /  4.8 ms','Wave IV',
      'The superior olivary complex, crossing fibers and lower lateral lemniscus may all contribute. Activity has spread to both sides of the pons.',
      'The trapezoid body carries many crossed fibers from the ventral cochlear nucleus. Other projections remain on the stimulated side. Some fibers ascend without a synapse in the superior olive.',
      'Wave IV may be distinct, absent as a separate peak, or merged with wave V into an IV–V complex. The curve here shows two peaks separated by a shallow dip.', ['asnm','acns','olive','meg']],
    ['Wave V','waveFive','Upper brainstem  /  5.7 ms','Wave V',
      'The sharp peak is strongly associated with lateral lemniscus fibers entering the inferior colliculus. The '+other+' side, opposite the click, is emphasized here.',
      'Human intracranial recordings link the sharp peak to activity near the end of the lateral lemniscus. The inferior colliculus may also contribute, particularly to the slower negative deflection that follows. Both sides receive auditory input.',
      'During monitoring, clinicians follow wave V latency, amplitude and shape relative to baseline. The I–V interval in this example is 4.1 ms. A change alone cannot identify its cause.', ['asnm','acns','intracranial','meg']],
    ['Waves VI–VII','waveLate','Later peaks  /  7.1 and 8.4 ms','Waves VI–VII',
      'These later peaks vary across people. Their sources remain uncertain. One proposal involves the medial geniculate body of the thalamus, above the midbrain.',
      'Recordings near the inferior colliculus have also detected activity at similar times. The illustration follows the next anatomical connection toward the thalamus. The evidence does not establish a separate generator for each peak.',
      'The two small peaks shown here are illustrative. In clinical recordings, later waves can be hard to distinguish. Waves I, III and V usually provide more reliable timing landmarks.', ['late','midbrain','meg','asnm']]
  ];
  return [
    ['Overview','soundOverview','Ascending auditory pathway','Auditory<br> Pathway',
      'Follow a click from the '+side+' cochlea into both sides of the brainstem. In BAER Monitor, select a waveform peak to explore its likely sources.',
      'The cochlear nerve carries signals to the brainstem on the same side as the ear. From there the pathway branches. Crossed and uncrossed fibers transmit information from one ear to both sides of the midbrain.',
      'BAER stands for brainstem auditory evoked response. Several structures can contribute to a single scalp peak. This view projects selected pathways onto a brainstem seen from behind, with the cerebellum removed.', ['anatomy','asnm','meg']],
    ['Ear','soundEar','01  /  Sound conduction','Middle ear',
      'Sound travels down the '+side+' ear canal and moves the eardrum. Three tiny middle ear bones transmit that motion to the inner ear.',
      'The malleus, incus and stapes form a chain of ossicles. The stapes footplate moves at the oval window and sets cochlear fluid in motion.',
      'During BAER monitoring, the sound must reach the cochlea. A blocked earphone tube or middle ear fluid can change the waveform even when the auditory nerve is intact.', ['ear','acns']],
    ['Cochlea','cochlea','02  /  Inner ear','Cochlea',
      'A traveling wave moves along the basilar membrane. High frequencies produce the strongest motion near the base. Lower frequencies peak nearer the apex.',
      'The cochlea coils around a bony core. Its middle chamber contains the organ of Corti, which rests on the basilar membrane. The animation magnifies local vibration in one slice of the membrane. The traveling wave moves along the spiral.',
      'A brief click excites a broad range of frequencies. Synchronized responses from the high-frequency basal region contribute strongly to the early BAER peaks.', ['ear','cochlea','asnm']],
    ['Hair cells','hairCells','03  /  Sensory transduction','Organ of Corti',
      'Motion bends the hair bundles. Inner hair cells release transmitter onto auditory nerve endings. Outer hair cells amplify and sharpen the mechanical response.',
      'Bending stereocilia in the excitatory direction opens channels and depolarizes the hair cell. Calcium entry at its base triggers release of glutamate onto the peripheral endings of spiral ganglion neurons.',
      'The hair cells produce graded electrical responses. Action potentials arise in the afferent nerve fibers that carry the sound information toward the brainstem.', ['ear','cochlea']],
    ['Nerve fiber','soundAxon','04  /  Auditory nerve','Auditory axon',
      'Spiral ganglion neurons send their central axons toward the brainstem. Together these axons form the cochlear division of cranial nerve VIII.',
      'Myelin insulates the axon. The action potential regenerates at gaps called nodes of Ranvier. The animation follows a single fiber toward the brainstem.',
      'A click synchronizes many fibers. Activity near the cochlea produces wave I, the earliest prominent neural peak of the auditory brainstem response.', ['cochlea','node','asnm']],
    ['Nerve entry','soundEntry','05  /  Cranial nerve VIII','Nerve entry',
      'The '+side+' cochlear nerve passes through the internal auditory canal and enters the brainstem at the junction of the pons and medulla.',
      'The cochlear and vestibular divisions travel together as cranial nerve VIII. Only the auditory fibers are highlighted. They enter the brainstem on the same side as the stimulated ear.',
      'Wave II is associated with the proximal auditory nerve near the brainstem. The exact origin of this scalp peak is less certain than that of wave I.', ['intracranial','asnm','meg']],
    ['First relay','soundNuclei','06  /  Lower brainstem','Cochlear nuclei',
      'Auditory nerve fibers branch to the dorsal and ventral cochlear nuclei on the '+side+'. These nuclei form the first central relay for sound.',
      'Different populations of neurons extract information about timing, intensity and frequency. The drawing groups these nuclei together at the lateral edge of the brainstem.',
      'The cochlear nuclei and nearby pathways are associated with wave III. Their outputs take several routes toward the midbrain.', ['anatomy','meg','nuclei']],
    ['Olive','soundOlive','07  /  Pons','Superior olive',
      'Many fibers cross through the trapezoid body. Others stay on the '+side+'. The superior olivary complex brings information from both ears together.',
      'During ordinary hearing, neurons here compare small differences in arrival time and sound level between the ears. Those differences help locate a sound in space.',
      'This model stimulates one ear at a time. Both superior olives can receive its input. Some ascending fibers bypass the olives. Several pontine pathways may contribute to wave IV.', ['olive','cortex','asnm']],
    ['Lemniscus','soundLemniscus','08  /  Ascending fibers','Lateral lemniscus',
      'This tract carries signals through the pons toward the midbrain. Each side carries information that can originate in either ear.',
      'Axons from the cochlear nuclei and superior olivary complex ascend together. Some synapse in nuclei of the lateral lemniscus before reaching the inferior colliculus.',
      'The lower part of the tract may contribute to wave IV. Activity near its upper termination is especially important for wave V.', ['anatomy','olive','meg']],
    ['Midbrain','soundColliculus','09  /  Midbrain','Inferior colliculus',
      'The inferior colliculi receive ascending signals on both sides. Fibers arriving here through the lateral lemniscus contribute to the prominent wave V.',
      'The inferior colliculus integrates auditory information from multiple brainstem pathways. Its neurons project through the brachium of the inferior colliculus to the medial geniculate body of the thalamus.',
      'A sharp wave V peak and the slower negative wave that follows can have different contributors. The BAER Monitor view separates their timing from the slowed anatomical animation.', ['anatomy','intracranial','meg']],
    ['Cortex','soundCortex','10  /  Beyond the brainstem','Auditory cortex',
      'The medial geniculate body relays sound information to auditory cortex in the temporal lobe. Both hemispheres receive input from the '+side+' ear.',
      'Primary auditory cortex lies on the transverse temporal gyri of Heschl, tucked inside the lateral sulcus. The glow marks the approximate surface projection in one hemisphere. The cortex itself is largely hidden from this angle.',
      'The early BAER peaks through wave V reflect nerve and brainstem activity. Demonstrating those responses alone cannot establish what a person consciously hears.', ['cortex','anatomy','meg']]
  ];
}

// Coordinate system of the posterior illustration, right-ear input.
// [camera center x, y, scale, thumbnail marker x, y, color].
const soundFrames={
  soundOverview:[500,481,1],
  soundEntry:[720,678,1.95,709,692,1],
  soundNuclei:[615,624,2.05,657,658,2],
  soundOlive:[500,562,1.83,398,561,2],
  soundLemniscus:[500,423,1.55,342,409,3],
  soundColliculus:[500,284,1.93,407,254,3],
  waveOne:[760,707,2.14,793,740,1],
  waveTwo:[707,672,2.1,709,692,1],
  waveThree:[609,626,1.95,657,658,2],
  waveFour:[500,535,1.56,398,561,2],
  waveFive:[500,302,1.74,407,254,3],
  waveLate:[500,219,1.7,333,169,3]
};
const auditoryInks=['#d5e1ec','#ffc072','#68eae7','#bd9aff'];
for(const key of Object.keys(soundFrames)){
  pictures[key]=['auditoryStem',null,1.04,'stemmap','Brainstem · Posterior projection'];
}
Object.assign(pictures,{
  soundEar:['auditory',2,.95,'','Middle ear · Cutaway'],
  soundClick:['auditory',2,.95,'','Acoustic stimulus'],
  cochlea:['auditory',0,.86,'','Cochlea · Cutaway'],
  hairCells:['auditory',1,.95,'fade','Organ of Corti · Section'],
  soundAxon:['auditory',3,.91,'soft','Cochlear nerve · Single fiber'],
  soundCortex:['macro',3,.87,'','Left hemisphere · Lateral view']
});
function auditoryThumbnail(node,key,left){
  if(left&&key!=='soundCortex')node.style.transform='scaleX(-1)';
  if(!soundFrames[key])return;
  const [x,y,z,mx,my,c]=soundFrames[key];
  if(!c)return;
  const art=node.firstElementChild;
  art.style.backgroundSize=(z*100)+'%';
  const offset=v=>((v/10*z-50)/(z-1))+'%';
  art.style.backgroundPosition=offset(x)+' '+offset(y);
  const marker=document.createElement('i');
  marker.style.cssText='left:'+(50+(mx-x)/10*z)+'%;top:'+(50+(my-y)/10*z)+'%;background:'+auditoryInks[c];
  node.append(marker);
}
function auditoryPlate(key,left){
  const [file,,scale,style,caption]=pictures[key];
  const N=file==='auditoryStem'?1000:627,mirror=left&&key!=='soundCortex';
  const p={key,N,scale,style,caption,mirror,paths:[],labels:[],blobs:[],hotspots:[],areas:[],focus:[N/2,N/2],windows:[],ripple:true};
  const label=(...a)=>p.labels.push(a);
  function path(c,d,r,start=0,end=1){p.paths.push([c,d,r]);p.windows.push([start,end])}
  function spot(x,y,c,size=8,rx=45,ry=rx){
    p.hotspots.push([x,y,c,size]);p.blobs.push([x,y,c,rx,ry]);
  }
  const side=left?'Left':'Right',opposite=left?'Right':'Left';
  if(soundFrames[key]){
    p.frame=soundFrames[key].slice(0,3);
    p.stemView=true;
    p.caption=side+' ear · Posterior view';
  }
  // Crossed and uncrossed projections share a time window. Their course and
  // size illustrate a subset of the pathways, not quantitative recruitment.
  const nerve='M876 768 C845 759 823 753 793 740 C757 726 731 705 709 692 Q680 675 657 658';
  const crossed='M657 658 C605 610 548 614 500 608 Q435 606 398 561';
  const direct='M657 658 Q617 619 602 561';
  const ascending=['M398 561 C381 516 341 472 342 409 C342 351 357 301 407 254',
                   'M602 561 C619 516 659 472 658 409 C658 351 643 301 593 254'];
  switch(key){
    case 'soundOverview':
      p.orientation='<g class="orientation" fill="#deeaf3" text-anchor="middle" font-size="26" font-weight="700">'+
        '<g fill="#10232e" stroke="#64839b"><circle cx="296" cy="52" r="28"/><circle cx="704" cy="52" r="28"/></g>'+
        '<text x="296" y="61">L</text><text x="704" y="61">R</text></g>';
      path(1,nerve,9,0,.25);path(2,crossed,8,.25,.53);path(2,direct,6,.25,.53);
      for(const d of ascending)path(3,d,7,.53,1);
      spot(876,768,1,12,67);spot(657,658,2,10);spot(398,561,2);spot(602,561,2);
      spot(407,254,3,11,71);spot(593,254,3,11,71);
      label(407,254,-1,.19,'Inferior colliculus','Midbrain',3,9);
      label(658,409,1,.28,'Lateral lemniscus','Ascending fibers',3,8);
      label(398,561,-1,.47,'Superior olive','Pons',2,7);
      label(657,658,1,.538,'Cochlear nuclei',side+' side',2,6);
      label(500,608,-1,.644,'Trapezoid body','Crossed fibers',2,7);
      label(876,768,1,.841,'Cochlea',side+' ear',1,2);
      p.focus=[634,608];break;
    case 'soundClick':
    case 'soundEar':
      path(1,'M537 273 Q476 313 420 298 Q371 280 296 299',4.5,0,.46);
      path(1,'M296 299 Q272 293 276 242 Q270 214 248 240 L222 246 Q233 312 204 282 L186 285',3,.46,.79);
      path(1,'M186 285 Q151 305 126 288',3,.79,1);
      spot(483,302,1,6,42);spot(129,289,1,7,49);
      label(430,294,1,.31,'Ear canal',side+' ear',1);
      label(289,305,1,.66,'Eardrum','',0);
      label(237,244,-1,.28,'Ossicles','Middle ear',0);
      label(130,287,-1,.66,'Cochlea','Inner ear',1,2);
      p.focus=[267,288];break;
    case 'cochlea':
      // Vibration in a cross-section. Propagation is along the spiral,
      // perpendicular to the plane of the exposed partition.
      p.blobs.push([302,436,1,85,31]);
      p.areas.push([1,'M219 437 Q307 454 397 408',4]);
      label(389,118,1,.226,'Apex','Lower frequencies',0);
      label(487,437,1,.72,'Basal turn','Higher frequencies',0);
      label(303,435,-1,.765,'Basilar membrane','Organ of Corti above',1,3);
      label(138,275,-1,.25,'Nerve fibers','Toward brainstem',1,4);
      p.focus=[299,417];break;
    case 'hairCells':
      path(1,'M148 385 Q138 425 116 457 Q87 492 20 511',4,.38,1);
      spot(150,383,1,5,37,25);p.blobs.push([180,311,1,59,84]);
      label(199,257,-1,.195,'Stereocilia','Hair bundle',0);
      label(169,343,-1,.465,'Inner hair cell','Receptor',1);
      label(469,339,1,.547,'Outer hair cells','Amplification',0);
      label(366,190,1,.22,'Tectorial membrane','',0);
      label(127,431,-1,.79,'Nerve ending','Spiral ganglion cell',1,4);
      p.focus=[166,349];break;
    case 'soundAxon':
      path(1,'M609 535 Q571 500 523 459 Q422 370 291 290 Q183 217 70 104 L15 39',4.5);
      spot(292,290,1,5,45);spot(70,104,1,4,28);spot(522,458,1,4,28);
      label(292,290,-1,.35,'Node of Ranvier','',1);
      label(416,346,1,.275,'Myelin sheath','Insulation',0);
      label(521,456,-1,.742,'Axon','Toward brainstem',1,5);
      p.focus=[292,290];break;
    case 'waveOne':
    case 'waveTwo':
    case 'soundEntry':{
      const distal=key==='waveOne',proximal=key==='waveTwo';
      path(1,nerve,5.5);
      if(!proximal)spot(793,740,1,6,37);
      if(!distal)spot(709,692,1,6,37);
      label(793,740,1,.355,'Distal VIII','Wave I',proximal?0:1,4);
      label(709,692,-1,.71,'Proximal VIII','Wave II',distal?0:1);
      label(657,658,-1,.255,'Cochlear nuclei',side+' side',0,6);
      label(876,768,1,.818,'Cochlea',side+' ear',0,2);
      p.focus=distal?[793,740]:[709,692];break;
    }
    case 'waveThree':
    case 'soundNuclei':
      path(1,nerve,5,0,.44);path(2,crossed,4.8,.44,1);path(2,direct,4.8,.44,1);
      spot(657,658,2,8,46);
      label(657,658,1,.40,'Cochlear nuclei',side+' side',2);
      label(731,705,1,.588,'Cochlear nerve','CN VIII',1,5);
      label(493,607,-1,.292,'Crossing fibers','Trapezoid body',2,7);
      p.focus=[657,658];break;
    case 'waveFour':
    case 'soundOlive':{
      const showTract=key==='waveFour',end=showTract?.59:1;
      path(2,crossed,6,0,end);path(2,direct,5,0,end);
      spot(398,561,2,7,42);spot(602,561,2,7,42);
      if(showTract){
        path(3,'M398 561 C381 516 341 472 342 409',5,end,1);
        path(3,'M602 561 C619 516 659 472 658 409',5,end,1);
        label(342,409,-1,.213,'Lateral lemniscus','Lower portion',3,8);
      }
      label(398,561,-1,.466,'Superior olive',opposite+' side',2);
      label(602,561,1,.339,'Superior olive',side+' side',2);
      label(500,608,-1,.756,'Trapezoid body','Crossing fibers',2);
      label(657,658,1,.799,'Cochlear nuclei','',0,6);
      p.focus=[500,598];break;
    }
    case 'soundLemniscus':
      for(const d of ascending)path(3,d,6);
      spot(342,409,3,6,34,91);spot(658,409,3,6,34,91);
      label(407,254,-1,.196,'Inferior colliculus','',0,9);
      label(658,409,1,.378,'Lateral lemniscus','Ascending fibers',3);
      label(398,561,-1,.777,'Superior olive','',2,7);
      p.focus=[342,409];break;
    case 'waveFive':
    case 'soundColliculus':{
      const peak=key==='waveFive';
      for(const [i,d] of ascending.entries())path(3,d,i&&peak?3:6.4);
      spot(407,254,3,8,56);spot(593,254,3,peak?4:8,peak?25:56);
      label(407,254,-1,.256,'Inferior colliculus',opposite+' side',3);
      label(593,254,1,.248,'Inferior colliculus',side+' side',peak?0:3);
      label(345,367,-1,.75,'Lateral lemniscus','Upper portion',3,8);
      p.focus=[411,266];break;
    }
    case 'waveLate':
      path(0,'M407 254 Q333 231 333 169 L324 90',3);
      path(0,'M593 254 Q667 231 667 169 L676 90',3);
      label(407,254,-1,.686,'Inferior colliculus','Midbrain',0);
      label(659,194,1,.289,'Toward thalamus','Proposed source',0);
      p.focus=[407,238];break;
    case 'soundCortex':
      // Surface projection only. Heschl’s gyri are buried in the lateral sulcus.
      p.blobs.push([293,270,0,80,46]);spot(293,270,0,7,58);
      label(293,270,1,.259,'Auditory cortex','Deep to surface',0);
      label(184,304,-1,.263,'Lateral sulcus','',0);
      label(245,363,-1,.684,'Temporal lobe','',0);
      label(471,453,1,.736,'Cerebellum','',0);
      p.focus=[293,270];break;
  }
  if(mirror){
    for(const a of p.labels){a[0]=N-a[0];a[2]*=-1}
    p.focus[0]=N-p.focus[0];
    if(p.frame)p.frame[0]=N-p.frame[0];
  }
  return p;
}

// A synthetic scalp average. Cubic segments have horizontal tangents at the
// marked peaks so the selectable points and the interpeak times stay aligned.
const baerPeaks=[[1.6,37,'I'],[2.7,47,'II'],[3.7,31,'III'],[4.8,34,'IV'],[5.7,24,'V'],[7.1,65,'VI'],[8.4,62,'VII']];
function auditoryTrace(){
  const peaks=baerPeaks;
  const knots=[[0,58],[.23,56],[.52,59],[.86,55],[1.16,60],peaks[0],[2.04,74],peaks[1],[3.05,61],
    peaks[2],[4.18,65],peaks[3],[5.06,40],peaks[4],[6.58,87],peaks[5],[7.65,79],peaks[6],[8.92,70],[9.51,59],[10,62]];
  let d='M0 58';
  for(let i=1;i<knots.length;i++){
    const [x,y]=knots[i-1],[u,v]=knots[i],dx=.37*(u-x);
    d+=' C'+(x+dx)*100+' '+y+' '+(u-dx)*100+' '+v+' '+u*100+' '+v;
  }
  const interval=(i,j)=>'<span>'+peaks[i][2]+'–'+peaks[j][2]+' <b>'+ (peaks[j][0]-peaks[i][0]).toFixed(1)+' ms</b></span>';
  const marker=([x,y,title],offset)=>'<span class="peakMark" style="left:'+offset+'%;--y:'+y+'%">'+title+'<i></i></span>';
  const buttons=peaks.slice(0,6).map(([x,y,title],k)=>{
    const end=k===5,width=end?23:9,mid=end?(peaks[6][0]+x)*5:x*10;
    const label=end?'Waves VI and VII, 7.1 and 8.4 milliseconds':'Wave '+title+', '+x+' milliseconds';
    const marks=peaks.slice(k,end?7:k+1).map(p=>marker(p,50+(p[0]*10-mid)*100/width)).join('');
    return '<button class="peak" data-peak="'+(k+1)+'" aria-label="'+label+'" title="'+label+'" style="left:'+mid+'%;width:'+width+'%;--tone:'+auditoryInks[[1,1,2,2,3,0][k]]+'">'+marks+'</button>';
  }).join('');
  return '<div class="chartnote">Simulated average <span>Vertex positive ↑</span></div>'+
    '<div class="baerTrace" role="group" aria-label="Select a peak of the auditory response">'+
      '<svg aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">'+
      '<path d="M0 58h1000" stroke="#ffffff24" stroke-dasharray="9 8"/>'+
      '<path d="'+d+'" fill="none" vector-effect="non-scaling-stroke" stroke="#7fe8e3" stroke-width="1.9"/></svg>'+buttons+'</div>'+
    '<div class="baerAxis"><span>0</span><span>2</span><span>4</span><span>6</span><span>8</span><span>10 ms</span></div>'+
    '<div class="baerIntervals">'+interval(0,2)+interval(2,4)+interval(0,4)+'</div>';
}
function highlightPeak(i,reduced){
  document.querySelectorAll('.peak').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.peak)===i));
  if(i===0&&!reduced)document.querySelector('.baerTrace').animate(
    [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:1200,easing:'linear'});
}
