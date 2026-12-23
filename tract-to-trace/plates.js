// Coordinates in native artwork pixels. Each atlas quadrant is a 627 px square.
// Path [neuron order, centerline, bundle width]. Label [x,y,side,screen height fraction,title,subtitle,order,lesson].
const pictures = {
  overview:['dorsal',null,1.145,'wide','Posterior view'],
  hand:['limbs',0,.87,'palmar','Right hand · Palmar view'],
  foot:['limbs',1,.88,'plantar','Right foot · Medial view'],
  receptor:['micro',0,.83,'cutaway','Pacinian corpuscle · Cutaway'],
  axon:['micro',1,.99,'soft','Peripheral nerve · Single fiber'],
  ganglion:['micro',2,.94,'fade','Dorsal root ganglion · Single neuron'],
  entry:['limbs',3,.94,'fade','Root entry · Posterior view'],
  cord:['macro',0,.92,'','Cervical cord · Dorsal up'],
  synapse:['micro',3,.93,'fade','Medullary synapse · Cutaway'],
  crossing:['obex',null,1.02,'','Caudal medulla · Dorsal up'],
  stem:['macro',1,.91,'','Brainstem · Posterior view'],
  thalamus:['macro',2,.83,'','Coronal section · From behind'],
  lateral:['macro',3,.83,'','Left hemisphere · Lateral view'],
  medial:['limbs',2,.83,'','Left hemisphere · Medial view']
};
const sensoryInks=['#d5e1ec','#ffad42','#30eaff','#c289ff'];
function plateData(key,foot,monitor) {
  const limb=foot?'foot':'hand';
  const [file,q,scale,style,caption]=pictures[key];
  const N=file==='dorsal'?1254:file==='obex'?1000:627;
  const plate={key,N,scale,style,caption,paths:[],labels:[],blobs:[],hotspots:[],areas:[],focus:[N/2,N/2]};
  const L=(...data)=>plate.labels.push(data);
  const P=(...data)=>plate.paths.push(data);
  const spot=(...data)=>plate.hotspots.push(data);
  const area=(...data)=>plate.areas.push(data);
  const glow=(...data)=>plate.blobs.push(data);
  if(key==='overview'){
    const start=foot?[638,646]:[654,642], vpl=foot?[557,349]:[574,352], end=foot?[606,102]:[405,177];
    // A dorsal projection through the near hemisphere. VPL and S1 lie deeper than the surface shown.
    P(1,foot?'M637 1130 C637 1012 635 855 636 748 Q636 687 638 646':'M1060 1126 C985 1109 918 1067 831 1033 S715 966 670 928 C641 904 646 875 646 805 C646 737 648 689 654 642',13);
    P(2,foot?'M638 646 C661 617 617 620 614 591 S602 518 579 473 Q551 413 557 349':'M654 642 C670 609 616 621 615 587 S605 514 592 468 Q571 404 574 352',13);
    P(3,foot?'M557 349 C521 343 514 289 536 239 C561 179 585 175 606 102':'M574 352 C519 344 528 297 491 253 S429 225 405 177',13);
    spot(...start,1,13);spot(...vpl,2,16);spot(...end,3,18);
    glow(...vpl,2,53,40);glow(...start,1,28,39);glow(...end,3,65,58);
    const ends=foot?[[579,82],[594,76],[611,68],[617,98],[611,128],[596,116]]:[[356,196],[378,174],[399,149],[418,134],[437,150],[397,203],[370,218]];
    for(let [x,y] of ends) area(3,'M'+(foot?'567 186 Q589 134 ':'460 227 Q415 200 ')+x+' '+y,3.7);
    L(...end,-1,.13,'Sensory cortex','Left S1',3,10);
    L(...vpl,1,.245,'Thalamus','VPL nucleus',2,9);
    L(foot?581:593,473,-1,.47,'Medial lemniscus','',2,8);
    L(627,611,1,.50,'Medulla','Sensory crossing',2,7);
    L(foot?636:646,785,-1,.735,'Dorsal column',foot?'Gracile fasciculus':'Cuneate fasciculus',1,5);
    L(foot?637:797,foot?956:1018,1,.791,foot?'From right foot':'From right hand',foot?'Lower limb':'Upper limb',1,1);
    plate.focus=[632,608];
  } else if(key==='hand'){
    const from=monitor?[283,530]:[226,53];
    P(1,monitor?'M283 530 Q273 572 271 623':'M226 53 C228 125 247 165 252 237 C255 291 297 320 301 408 S274 537 271 623',5);
    spot(...from,1,9);glow(...from,1,36,35);
    if(!monitor){
      L(226,53,-1,.19,'Vibration','Index fingertip',1,2);
      L(251,223,1,.347,'Digital branch','',1,3);
    } else L(283,530,-1,.66,'Wrist stimulus','Right median nerve',1);
    L(298,453,1,.70,'Median nerve',monitor?'Mixed nerve':'Wrist',1,3);
    plate.focus=from;
  } else if(key==='foot'){
    const from=monitor?[94,293]:[579,486];
    P(1,monitor?'M94 293 Q101 162 121 18':'M579 486 C498 478 457 482 400 468 C338 453 231 437 168 397 Q94 349 94 293 Q101 162 121 18',5);
    spot(...from,1,11);glow(...from,1,31,29);
    L(94,293,-1,.394,monitor?'Ankle stimulus':'Tibial nerve','Behind medial malleolus',1,3);
    if(!monitor){
      L(579,486,1,.54,'Vibration','Great toe',1,2);
      L(320,449,-1,.78,'Medial plantar nerve','',1,3);
    } else L(110,111,1,.295,'Tibial nerve','Mixed nerve',1,3);
    plate.focus=monitor?from:[409,444];
  } else if(key==='receptor'){
    P(1,'M321 294 C318 357 322 473 310 538 Q304 588 293 621',4);
    spot(321,293,1,8);glow(321,292,1,45,81);
    L(415,180,1,.24,'Lamellae','Layered capsule',0);
    L(321,293,-1,.42,'Nerve ending','',1);
    L(308,543,1,.79,'Sensory fiber','Aβ afferent',1,3);
    plate.focus=[319,307];
  } else if(key==='axon'){
    P(1,'M568 532 Q478 453 418 399 Q351 327 314 301 Q236 240 158 165 Q111 132 55 48',4);
    for (const [x,y] of [[470,449],[314,301],[158,165]])spot(x,y,1,7);
    L(158,165,-1,.33,'Node of Ranvier','Gap in myelin',1);
    L(263,216,1,.25,'Myelin sheath','Schwann cell',0);
    L(467,445,-1,.74,'Axon','Toward spinal cord ↖',1);
  } else if(key==='ganglion'){
    P(1,'M583 436 C450 435 366 436 317 432 C278 436 183 436 40 436',4);
    area(1,'M317 432 Q316 399 313 345',4);
    glow(316,239,1,113,102);
    L(265,216,-1,.285,'Cell body','Sensory neuron',1);
    L(317,432,1,.525,'T-junction','No relay here',1);
    L(164,437,-1,.805,'Central branch','To spinal cord',1,5);
    L(485,436,1,.793,'Peripheral branch','From '+limb,1,3);
    plate.focus=[319,361];
  } else if(key==='entry'){
    // Right dorsal root entry. The response has multiple possible sources in the spinal cord.
    const x=foot?323:348;
    P(1,'M550 267 C507 248 488 235 459 231 C428 227 402 222 374 237 Q'+x+' 242 '+x+' 208 V40',5);
    area(1,'M'+x+' 231 Q354 242 350 266 T359 298',2.5);
    glow(351,291,1,43,54);
    L(462,232,1,.219,'Dorsal root ganglion','',0);
    L(400,230,1,.56,'Sensory root',foot?'Lumbosacral input':'Cervical input',1);
    L(x,107,-1,.19,'Dorsal column',foot?'Gracile fasciculus':'Cuneate fasciculus',1);
    L(355,289,-1,.662,'Local circuits','Spinal collateral',1);
    plate.focus=[348,225];
  } else if(key==='cord'){
    const cuneate='M373 123 Q411 133 433 147 C413 218 372 232 344 275 Q348 207 373 123Z';
    const gracile='M321 137 Q339 106 373 123 Q349 207 344 275 Q333 284 319 285 Z';
    area(foot?1:0,gracile,0);area(foot?0:1,cuneate,0);
    const ax=foot?340:387, ay=foot?177:166;
    spot(ax,ay,1,8);glow(ax,ay,1,54,73);
    L(340,177,-1,.215,'Gracile fasciculus','Lower body',foot?1:0);
    L(387,166,1,.20,'Cuneate fasciculus','Upper body',foot?0:1);
    L(225,356,-1,.735,'Gray matter','Ventral horn',0);
    L(495,318,1,.68,'White matter','',0);
    plate.focus=[352,199];
  } else if(key==='synapse'){
    P(1,'M322 49 C317 178 298 199 302 286 Q304 341 306 368',5);
    glow(305,372,1,122,72);glow(317,459,2,150,43);
    L(257,206,-1,.265,'Axon terminal','First-order neuron',1);
    L(399,306,1,.394,'Synaptic vesicles','',1);
    L(276,424,-1,.60,'Synaptic cleft','',0);
    L(382,455,1,.796,'Dendrite','Second-order neuron',2,7);
    plate.focus=[312,412];
  } else if(key==='crossing'){
    const route=foot?[577,218]:[695,335];
    P(2,foot?'M577 218 C633 262 603 299 610 364 C618 434 608 471 574 505 Q537 544 500 565 Q472 580 471 621':'M695 335 C673 406 596 492 500 514 Q476 520 471 548',12);
    spot(...route,1,12);spot(471,foot?621:548,2,10);
    glow(...route,1,67,54);glow(471,foot?621:548,2,29,49);
    L(...route,1,.205,foot?'Gracile nucleus':'Cuneate nucleus','Right medulla',1,6);
    L(foot?611:650,foot?435:423,1,.55,'Internal arcuate fibers','',2);
    L(500,foot?565:514,-1,.33,'Midline crossing','',2);
    L(471,foot?621:548,-1,.698,'Medial lemniscus','Left medulla',2,8);
    plate.focus=[537,493];
  } else if(key==='stem'){
    P(2,foot?'M297 318 C283 264 263 257 251 192 C240 132 249 104 244 54':'M299 311 C291 263 281 223 278 190 C270 145 271 95 267 54',7);
    const a=foot?261:284;
    L(foot?246:270,109,-1,.201,'Midbrain','',2);
    L(a,229,1,.35,'Medial lemniscus','Deep to dorsal surface',2);
    L(foot?297:299,316,-1,.552,'Medulla','Above crossing',2,7);
    L(398,233,1,.61,'Pons','Dorsal aspect',0);
    plate.focus=[294,222];
  } else if(key==='thalamus'){
    const x=foot?249:266;
    P(2,'M282 470 Q279 427 '+x+' 377',6);
    P(3,foot?'M249 377 Q231 363 214 330 C179 247 202 204 232 159 S275 115 291 80':'M266 377 Q229 359 210 324 Q176 216 105 160',6);
    glow(x,377,2,30,24);spot(x,377,2,8);
    L(x,377,-1,.473,'VPL nucleus','Left thalamus',2);
    L(209,325,-1,.757,'Internal capsule','Posterior limb',3);
    L(foot?232:138,foot?159:196,1,.28,'To sensory cortex','Corona radiata',3,10);
    L(314,367,1,.72,'Third ventricle','Midline',0);
    plate.focus=[265,333];
  } else if(key==='lateral'){
    area(3,'M350 89 C346 120 331 123 321 140 Q305 162 299 182 C290 207 275 204 277 227 Q300 230 318 210 C338 182 333 164 357 148 Q382 124 370 100Z',0);
    glow(325,159,3,61,74);spot(325,159,3,10);
    L(325,159,1,.193,'Hand area','Left S1',3);
    L(296,143,-1,.241,'Central sulcus','',0);
    L(296,205,1,.566,'Postcentral gyrus','',3);
    L(450,450,1,.784,'Cerebellum','',0);
    plate.focus=[321,167];
  } else if(key==='medial'){
    area(3,'M246 67 C263 45 304 42 314 57 C320 70 310 86 317 103 C307 111 281 114 266 124 C257 102 238 83 246 67Z',0);
    glow(285,88,3,58,55);spot(285,88,3,10);
    L(285,88,1,.22,'Foot area','Left medial S1',3);
    L(264,105,-1,.19,'Paracentral lobule','Posterior part',3);
    L(366,198,1,.49,'Corpus callosum','',0);
    L(146,430,-1,.801,'Cerebellum','',0);
    plate.focus=[284,130];
  }
  // Orient palmar and medial views to the patient's right extremities.
  if(key==='hand'||key==='foot'){
    plate.labels.forEach(label=>{label[0]=N-label[0];label[2]*=-1});
    plate.focus[0]=N-plate.focus[0];
  }
  return plate;
}
function picture(key){
  const [file,q]=pictures[key];
  const position=q===null?'':('background-size:200% 200%;background-position:'+(q%2?'100%':'0')+' '+(q>=2?'100%':'0')+';');
  const orientation=['hand','foot','apb'].includes(key)?'transform:scaleX(-1);':'';
  return '<span class="specimen art-'+file+'" style="'+position+orientation+'"></span>';
}
