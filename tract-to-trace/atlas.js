// Each lesson links to its anatomy plate and to the evidence used to write it.
const references = {
  pathway: ['UTHealth Houston · Neuroscience Online', 'Section 2, chapter 4.6 · Medial lemniscal pathway, figures 4.4–4.6', 'https://nba.uth.tmc.edu/neuroscience/m/s2/chapter04.html'],
  purves: ['Purves et al. · Neuroscience, 2nd edition', 'Chapter 9 · The major afferent pathway for mechanosensory information, figures 9.6–9.7', 'https://www.ncbi.nlm.nih.gov/books/NBK11142/'],
  cord: ['UTHealth Houston · Cervical spinal cord', 'Neuroanatomy Online, Lab 2 · Microscopic section and arrangement of the posterior columns', 'https://nba.uth.tmc.edu/neuroanatomy/L2/Lab02p08_index.html'],
  stem: ['UTHealth Houston · Brainstem sections', 'Neuroanatomy Online, Lab 2 · The sensory crossing near the obex and rotation of the medial lemniscus', 'https://nba.uth.tmc.edu/neuroanatomy/L2/Lab02p21_index.html'],
  obex: ['Bergman, Afifi & Heidger · Atlas of Microscopic Anatomy', 'Section 17, plate 17.329 · Human medulla at the sensory decussation', 'https://www.anatomyatlases.org/MicroscopicAnatomy/Section17/Plate17329.shtml'],
  ssep: ['Toleikis et al. · ASNM position statement, 2024', 'Intraoperative somatosensory evoked potential monitoring, sections 3–5 and 7.1 · Anatomy, stimulation, recordings and limitations', 'https://link.springer.com/article/10.1007/s10877-024-01201-x'],
  acns: ['American Clinical Neurophysiology Society · Guideline 9D', 'Short-latency SSEPs · Median and tibial nerve recordings, figures 10 and 12', 'https://www.acns.org/pdf/guidelines/Guideline-9D.pdf'],
  touch: ['Purves et al. · Mechanoreceptors specialized to receive tactile information', 'Neuroscience, chapter 9 · Cutaneous receptors and their responses', 'https://www.ncbi.nlm.nih.gov/books/NBK10895/'],
  hand: ['StatPearls · Anatomy of the median nerve', 'Palmar digital branches and sensory distribution', 'https://www.ncbi.nlm.nih.gov/books/NBK448084/'],
  foot: ['StatPearls · Arches of the foot', 'Tibial and medial plantar nerves in the sole', 'https://www.ncbi.nlm.nih.gov/books/NBK587361/'],
  drg: ['StatPearls · Dorsal root ganglion','Pseudounipolar neurons, the T-junction and sensory roots','https://www.ncbi.nlm.nih.gov/books/NBK532291/'],
  node: ['Purves et al. · Increased conduction velocity as a result of myelination', 'Neuroscience, chapter 3 · Saltatory conduction and nodes of Ranvier', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK10921/'],
  cortex: ['StatPearls · Postcentral gyrus', 'Primary somatosensory cortex and its body map', 'https://www.ncbi.nlm.nih.gov/books/NBK549825/']
};

function anatomy(foot) {
  const limb=foot?'foot':'hand', tract=foot?'gracile':'cuneate', nerve=foot?'tibial':'median';
  const root=foot?'lumbosacral':'cervical';
  const site=foot?'sole of the right great toe':'pad of the right index finger';
  const target=foot?'posterior paracentral lobule':'lateral postcentral gyrus';
  // thumbnail, plate, eyebrow, heading, short explanation, deeper reading, references
  return [
    ['Overview','overview','Ascending sensory pathway','Dorsal Column–<br>Medial Lemniscus',
     'The DCML pathway carries fine touch, vibration, and conscious proprioception from the body to the primary somatosensory cortex.',
     'Proprioception is your sense of where your body parts are, even with your eyes closed. Here, follow one example of vibration from the '+site+'. Other receptors contribute other sensations to the pathway.',
     'The first neuron ascends on the right. The second crosses in the lower medulla and ascends on the left. The third links the left thalamus to the left sensory cortex. The colors follow these three neurons. The overview projects deep structures through the back of the head, with the cerebellum omitted.',
     ['pathway','purves','stem']],
    ['Stimulus',limb,'01   /   Sensory input',foot?'Right great toe':'Right index finger',
     foot?'Vibration under the great toe deforms a sensory ending. Its fiber runs in the medial plantar nerve and then the tibial nerve.':'A vibration at the fingertip deforms a sensory ending. Its fiber runs in a palmar digital branch of the median nerve.',
     'The illuminated route follows one sensory fiber from the '+site+'. The '+nerve+' nerve is a mixed nerve. Other fibers in it carry different sensory signals or control muscles.',
     'Switch to SSEP monitor to see how electrical stimulation at the '+(foot?'ankle':'wrist')+' bypasses the skin receptor and recruits a population of nerve fibers.',[limb,'touch','ssep']],
    ['Receptor','receptor','02   /   First-order neuron','Pacinian corpuscle',
     'A Pacinian corpuscle is especially sensitive to high-frequency vibration. Pressure changes deform its layered capsule and the nerve ending inside.',
     'This rapidly adapting receptor lies deep in the skin or subcutaneous tissue. Its response fades during steady pressure. Repeated changes in pressure can keep exciting the ending.',
     'Deformation opens mechanically sensitive channels. A large enough receptor potential triggers action potentials in the afferent fiber. The animation slows this process down.', ['touch','purves']],
    ['Nerve fiber','axon','03   /   First-order neuron','Myelinated axon',
     'The signal travels toward the spinal cord along a large Aβ sensory fiber. Myelin insulates the axon between small gaps called nodes of Ranvier.',
     'Current spreads rapidly beneath each myelin segment. Voltage-gated sodium channels at the next node regenerate the action potential. This is saltatory conduction.',
     'The bright flashes mark regeneration at the nodes. The moving glow represents propagation, with timing and distances exaggerated. Electrical stimulation also recruits large, fast-conducting afferents.', ['node','ssep']],
    ['Dorsal root','ganglion','04   /   First-order neuron','Dorsal root ganglion',
     'The cell body sits off a T-shaped junction in the right '+root+' dorsal root ganglion. The impulse passes into the central branch without a synapse here.',
     'This sensory neuron is pseudounipolar. One short stem connects the cell body to the peripheral and central branches of the same axon. The central branch enters the spinal cord through the dorsal root.',
     'The main branch turns upward in the dorsal column. Collateral branches can contact spinal circuits. A mixed nerve carries fibers from several roots, so this example does not identify one root for the entire nerve.', ['drg','purves','pathway','ssep']],
    ['Spinal cord','cord','05   /   First-order neuron',foot?'Fasciculus gracilis':'Fasciculus cuneatus',
     foot?'The main branch from the foot ascends on the right, close to the midline. This cervical section shows the gracile fasciculus medial to the cuneate fasciculus.':'The hand fiber ascends on the right in the cuneate fasciculus. In the cervical cord it lies lateral to the gracile fasciculus, which carries lower-body input.',
     'This is a transverse cervical section viewed from above, with dorsal at the top and the patient’s right on the right. The highlighted fibers travel toward you. The central butterfly is gray matter.',
     'The gracile fasciculus carries lower trunk and leg input. The cuneate fasciculus joins it from about T6 upward. A right thoracic dorsal column lesion can interrupt signals from the right foot while sparing hand signals that enter higher up.', ['cord','pathway','ssep']],
    ['Medulla','synapse','06   /   First relay',foot?'Gracile nucleus':'Cuneate nucleus',
     'In the right '+tract+' nucleus of the caudal medulla, the first-order axon releases neurotransmitter onto a second-order neuron. The pathway has yet to cross.',
     'The upper terminal belongs to the first-order neuron. When an impulse arrives, vesicles release neurotransmitter across the synaptic cleft. Receptors on the second-order cell respond to it.',
     'The dorsal column nuclei are paired. Gracile nuclei sit nearer the midline and cuneate nuclei farther out. The next view puts this microscopic relay in the context of the whole medulla.', ['pathway','stem','obex']],
    ['Crossing','crossing','07   /   Second-order neuron','Sensory decussation',
     'Axons from the right '+tract+' nucleus sweep forward as internal arcuate fibers. They cross the midline in the lower medulla to form part of the left medial lemniscus.',
     'Decussation means crossing. The section shows the caudal medulla near the obex, viewed from above. Dorsal is up. Follow the highlighted arc from the right dorsal column nucleus to the left side, just behind the pyramids.',
     'A right-sided interruption of this tract in the spinal cord can affect sensation on the right below the injury. Above the sensory crossing, the same right-sided input travels on the left. The motor pyramidal crossing occurs at a different level.', ['stem','obex','purves']],
    ['Lemniscus','stem','08   /   Second-order neuron','Medial lemniscus',
     'The left medial lemniscus carries the right '+limb+' signal up through the medulla, pons, and midbrain toward the thalamus.',
     'The tract runs deep in the brainstem. The line is a projection through its dorsal surface. In the medulla the lemniscus lies just behind the pyramids. It flattens and shifts laterally as it passes through the pons.',
     'Its body map rotates along the way. Upper limb fibers lie dorsal to lower limb fibers in the medulla. Farther up, hand fibers become more medial and leg fibers more lateral.', ['stem','purves']],
    ['Thalamus','thalamus','09   /   Second relay','VPL thalamus',
     'In the left ventral posterolateral (VPL) nucleus, the second-order neuron synapses on a third-order neuron. Its axon enters the posterior limb of the internal capsule.',
     'The VPL receives signals from the body. The nearby ventral posteromedial nucleus receives much of the sensory input from the face via a separate trigeminal pathway.',
     'In this coronal section viewed from behind, the thalamus lies beside the third ventricle. Beyond the internal capsule, thalamocortical fibers fan out in the corona radiata. The projection is schematic.', ['pathway','purves','cortex']],
    ['Cortex',foot?'medial':'lateral','10   /   Third-order neuron','Sensory cortex',
     'The right '+limb+' signal reaches the left primary somatosensory cortex (S1). The '+limb+' is represented on the '+target+'.',
     'S1 contains an organized map of the opposite side of the body. The hand occupies a large area on the lateral surface. The leg and foot are tucked into the medial wall between the hemispheres.',
     'This view shows the '+(foot?'inner surface of the left hemisphere with the front of the brain to the right.':'outer surface of the left hemisphere with the front of the brain to the left.')+' The colored patch marks an approximate representation. Individual cortical maps vary.', ['pathway','cortex','ssep']]
  ];
}

function monitoring(foot) {
  const name=foot?'Tibial':'Median', nerve=name.toLowerCase(), site=foot?'ankle':'wrist';
  const rows = [
    ['Stimulus',foot?'foot':'hand','Stimulation',name+' nerve SSEP',
     'Electrical stimulation of the right '+nerve+' nerve at the '+site+' bypasses the receptor. Averaged recordings reveal the response along the pathway.',
     'Somatosensory evoked potentials (SSEPs) reflect the synchronized response of many nerve fibers to repeated stimuli. The illustration follows the ascending sensory component. A mixed nerve also contains motor fibers.'],
    ['Peripheral','axon','Peripheral recording',foot?'Popliteal fossa':'Erb’s point',
     foot?'A recording behind the right knee picks up the passing volley in the nerve. Its timing depends on the distance from the ankle.':'A recording over the right brachial plexus shows a traveling volley near 9 ms. This peripheral response is called N9.',
     foot?'The two recording sites in this example are distal and proximal in the popliteal fossa. The illustration magnifies a representative axon. The actual recording sums activity in many fibers.':'The right Erb’s point recording is referenced to the opposite Erb’s point. This compound nerve response can help establish whether stimulation produced an afferent volley before the spinal cord.'],
    ['Segmental','entry','Segmental recording',foot?'Lumbar N22':'Cervical N13',
     foot?'The lumbar response near 22 ms reflects local spinal circuits. The main ascending branch continues in the gracile fasciculus.':'The cervical response near 13 ms can have several generators. The main ascending branch continues in the cuneate fasciculus.',
     foot?'A lower-back recording can contain both intrinsic spinal activity and a traveling root potential. The illustration shows the sensory input to these circuits. N22 is not a synapse in the ganglion.':'A cervical recording can include activity of local spinal circuits. Do not infer that the main dorsal column axon has already relayed to the second-order neuron. That relay occurs in the medulla.'],
    ['Subcortical','stem','Subcortical recording',foot?'Far-field P31':'Far-field P14',
     foot?'A positive deflection near 31 ms may reflect the dorsal column nuclei, the lower medial lemniscus, or both.':'A positive deflection near 14 ms likely reflects activity in the medial lemniscus in the upper medulla.',
     'A far-field potential can be recorded away from its source. A peak may have multiple contributors. It cannot establish the precise time of a single synapse or the moment a fiber crosses the midline.'],
    ['Cortical',foot?'medial':'lateral','Cortical recording',foot?'Cortical P37':'Cortical N20',
     foot?'The right foot projects to left medial S1. P37 can be largest near the midline or even over the right scalp because of the orientation of its generator.':'The right median nerve projects to left S1. The early cortical negativity near 20 ms is typically largest over the opposite centroparietal scalp.',
     foot?'The initial positivity is followed by a negative deflection often called N45. A scalp maximum on the stimulated side can occur even when the pathway crosses normally.':'The early negative deflection is followed by a positivity. The recording measures summed cortical activity and depends on the position of both recording and reference electrodes.']
  ];
  return rows.map((r,i)=>[...r, i===0?'These synthetic traces use the negative-up convention. N and P indicate polarity. The numbers give approximate adult latencies in milliseconds. Recording montage, height, temperature and anesthesia can all affect what you see.':'The traces show idealized shapes with independent vertical scaling. Monitoring depends on reproducible baselines and the clinical context. A preserved SSEP does not establish that motor pathways are intact.', ['ssep','acns','pathway']]);
}
