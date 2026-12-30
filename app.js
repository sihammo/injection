// [mode, composant PCB, titre, texte]
const Q=(q,r)=>`<p><b>${q}</b></p><p>${r}</p>`;
const S=[
['cover','','Rétro-ingénierie d’une mini presse à injection plastique','<p>Présentation de projet<br><b>Mehdi MOKKEDES</b> · 2026 – 2027</p>'],
['','','Introduction','<p>La conception classique part d’un besoin pour arriver à un produit.</p><p>La <b>rétro-ingénierie</b> fait le chemin inverse : partir d’un produit existant pour comprendre comment il a été conçu.</p><ul><li>Observer</li><li>Mesurer</li><li>Modéliser</li><li>Améliorer</li></ul>'],
['','','Notre produit','<p>Une <b>mini presse manuelle d’injection plastique</b>. Les granulés fondent, le levier pousse le piston, la matière remplit le moule.</p><img src="img/machine.png" alt="La machine">'],
['','','Conception 3D : notre démarche','<ol><li>Observation de l’appareil réel.</li><li>Mesures au <b>pied à coulisse</b>.</li><li>Vérification des cotes.</li><li>Dessin des pièces sous <b>Fusion 360</b>.</li><li>Assemblage.</li></ol>'],
['view','','Vue 360°','<p><b>Cliquez</b> sur la machine pour l’assembler ou l’éclater. Glissez pour tourner.</p><p><small>Modèle simplifié pour la présentation.</small></p>'],
['','','Notre modèle sous Fusion 360','<img src="img/fusion.png" alt="Assemblage sous Fusion 360">'],
['','','Les sous-ensembles','<img src="img/detail.png" alt="Ensemble de pression et godet">'],
['pcb','all','Conception du PCB','<p>Nous avons d’abord étudié le <b>fonctionnement</b> : les boutons, ce qu’ils règlent, les paramètres.</p><p>Un bouton augmente la température, un autre la diminue.</p>'],
['pcb','esp','Qui commande ?',Q('Comment l’appareil fonctionne-t-il ?','Un microcontrôleur gère tout. Nous avons choisi l’<b>ESP32</b>.')],
['pcb','ui','Le réglage',Q('Comment monter ou baisser la température ?','Avec des <b>boutons poussoirs</b>.')],
['pcb','tc','La mesure',Q('Comment connaître la température ?','Un thermocouple K, lu par le circuit <b>MAX31855</b>.')],
['pcb','drv','La chauffe',Q('Comment allumer la résistance ?','L’ESP32 commande un <b>relais statique (SSR)</b> qui coupe et rétablit le 220 V.')],
['pcb','usb','Notre alimentation',Q('Comment la carte est-elle alimentée ?','Dans notre version, par un port <b>USB-C</b>.')],
['pcb','pwr','Dans la réalité : 220 V',Q('Et sur la vraie machine ?','L’appareil est branché sur le <b>220 V alternatif</b>. Il faut un module <b>AC/DC</b> (transformateur, redresseur, filtre) pour obtenir 5 V continu.')],
['final','all','L’assemblage','<p>La conception <b>3D</b> et le <b>PCB</b> réunis.</p>'],
['final','all','Notre produit','<p>Observé, mesuré, modélisé : la <b>rétro-ingénierie</b> est faite.</p><p><b>Merci. Questions ?</b></p>']];
const $=id=>document.getElementById(id),T=THREE;
$('m').innerHTML=S.map((s,i)=>`<section class="${s[0]} ${i===5||i===6?'wide':''}"><div class="t"><h${i?2:1}>${s[2]}</h${i?2:1}>${s[3]}</div></section>`).join('');
const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));document.body.prepend(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,200);
sc.add(new T.HemisphereLight(0xffffff,0x556066,.9));const d=new T.DirectionalLight(0xffffff,.7);d.position.set(5,10,8);sc.add(d);
const P={};
function part(n,ex){const g=new T.Group();g.userData={ex:new T.Vector3(...ex),m:{}};sc.add(g);return P[n]=g}
function mesh(g,geo,c,x,y,z){const M=g.userData.m;const mt=M[c]||(M[c]=new T.MeshStandardMaterial({color:c,metalness:.45,roughness:.4,transparent:true}));const o=new T.Mesh(geo,mt);o.position.set(x,y,z);g.add(o);return o}
const box=(g,w,h,l,c,x,y,z)=>mesh(g,new T.BoxGeometry(w,h,l),c,x,y,z);
const cyl=(g,r,h,c,x,y,z,r2)=>mesh(g,new T.CylinderGeometry(r,r2??r,h,32),c,x,y,z);
const G=0x1d7a43,Rd=0xb72b30,St=0xc4ccd0,Dk=0x30363a,Al=0xaeb6ba;
let g=part('base',[0,-2,0]);box(g,5,.3,3.2,Al,0,0,0);for(const x of[-2.2,2.2])for(const z of[-1.3,1.3])cyl(g,.2,.3,0xa8763e,x,-.3,z);cyl(g,.2,1.4,St,1.6,.8,.7);
g=part('vise',[-3.5,-.8,1.5]);box(g,2.4,.2,1.8,Dk,-1,.25,0);box(g,1.7,.8,.25,Dk,-1,.7,-.55);box(g,1.7,.8,.25,Dk,-1,.7,.55);cyl(g,.08,1,St,-1,.65,1.1).rotation.x=1.57;cyl(g,.05,.8,St,-1,.65,1.6).rotation.z=1.57;
g=part('mold',[0,-.3,4.5]);for(const s of[-1,1]){const x=-1+s*.62;box(g,1.2,1.4,.2,St,x,.85,0);mesh(g,new T.TorusGeometry(.2,.055,12,32),Dk,x,.5,.11);box(g,.1,.75,.05,Dk,x,1.05,.11);for(const y of[1.2,1.36])box(g,.22,.07,.05,Dk,x+.13,y,.11);box(g,.6,.05,.05,Dk,x-s*.3,.95,.11).rotation.z=s*.5}
g=part('box',[0,0,0]);box(g,3.5,1.5,1.7,Rd,0,2.25,0);box(g,3.55,.12,1.75,Al,0,3.05,0);
const cv=document.createElement('canvas');cv.width=128;cv.height=80;const c2=cv.getContext('2d');c2.fillStyle='#111';c2.fillRect(0,0,128,80);c2.font='bold 34px monospace';c2.fillStyle='#f43';c2.fillText('200',34,35);c2.fillStyle='#3d6';c2.fillText('200',34,70);
const sm=new T.Mesh(new T.PlaneGeometry(1,.65),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true}));sm.position.set(.5,2.2,.86);g.add(sm);g.userData.m.s=sm.material;
g=part('column',[3,.8,-.5]);cyl(g,.25,7.4,St,1.1,3.8,0);cyl(g,.29,.45,Dk,1.1,7.7,0);cyl(g,.45,.4,Al,1.1,3.3,0);
g=part('head',[1,3,0]);box(g,2.8,1.6,.9,G,.1,5.7,0);cyl(g,.45,1.7,G,1.1,5.7,0);cyl(g,.4,.5,G,-.8,5.6,.55).rotation.x=1.57;cyl(g,.08,3,St,-.2,7.8,-.2);box(g,.9,.1,.15,St,-.6,9.25,-.2);
g=part('lever',[-2.2,1.5,3]);const lv=new T.Group();lv.position.set(-.8,5.6,.95);g.add(lv);const tmp={userData:g.userData,add:o=>lv.add(o)};cyl(tmp,.24,.4,St,0,0,0).rotation.x=1.57;cyl(tmp,.09,3.4,St,0,1.7,0);mesh(tmp,new T.SphereGeometry(.3,32,16),Rd,0,3.5,0);
g=part('piston',[-2.8,3,0]);const pi=new T.Group();g.add(pi);const tp={userData:g.userData,add:o=>pi.add(o)};box(tp,.4,2.6,.4,Dk,-1,6,0);for(let i=0;i<9;i++)box(tp,.12,.09,.3,Dk,-.76,5+i*.22,0);cyl(tp,.14,1.6,St,-1,4,0);box(tp,.8,.15,.6,G,-1,7.35,0);
g=part('spring',[-.5,6,0]);const pts=[];for(let i=0;i<=400;i++){const a=i/400*Math.PI*36;pts.push(new T.Vector3(Math.cos(a)*.17,i/400,Math.sin(a)*.17))}
const sp=mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),600,.035,6),St,-1,7.4,-.2);
g=part('hopper',[-3,.9,.3]);const hp=mesh(g,new T.CylinderGeometry(.65,.25,.6,32,1,true),St,-1,3.75,0);hp.material.side=2;cyl(g,.27,2.1,St,-1,2.45,0);cyl(g,.06,.3,0xc98a3a,-1,1.3,0,.03);for(let i=0;i<3;i++)mesh(g,new T.TorusGeometry(.33,.05,8,32),Al,-1,3.15+i*.14,0).rotation.x=1.57;
const pcb=makePCB(T,sc);const secs=[...document.querySelectorAll('section')];let act=-1,yaw=.6,pit=.25,drag=null;
const C=R.domElement;C.style.touchAction='pan-y';
C.onpointerdown=e=>{drag=[e.clientX,e.clientY];C.setPointerCapture(e.pointerId)};
C.onpointerup=C.onpointercancel=()=>drag=null;
C.onpointermove=e=>{if(!drag||S[act][0]!=='view')return;yaw-=(e.clientX-drag[0])*.008;pit=Math.max(-.2,Math.min(1.5,pit+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY]};
document.querySelectorAll('#views button').forEach(b=>b.onclick=()=>[yaw,pit]=b.dataset.v.split(',').map(Number));
addEventListener('keydown',e=>{const d=['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0;if(!d)return;e.preventDefault();const h=secs[0].offsetHeight;scrollTo({top:(Math.round(scrollY/h)+d)*h,behavior:'smooth'})});
function size(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;const m=innerWidth<=800;cam.setViewOffset(innerWidth,innerHeight,m?0:-innerWidth*.2,m?innerHeight*.22:0,innerWidth,innerHeight)}
addEventListener('resize',size);size();
sp.position.y=7.4;sp.scale.y=1.8;lv.rotation.z=.35;
let open=0,ex=0,down=null;
C.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
C.addEventListener('pointerup',e=>{if(down&&S[act][0]==='view'&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6)open=1-open});
function frame(){requestAnimationFrame(frame);
const i=Math.max(0,Math.min(S.length-1,Math.round(scrollY/secs[0].offsetHeight))),[mode,key]=S[i];
if(i!==act){act=i;open=mode==='view'?1:0;if(mode!=='view')ex=0;const[bg,c]=mode==='pcb'?['#062e2a','#5dffb0']:mode==='view'?['#2b3036','#45d9ff']:mode==='final'?['#4a1630','#ff6b81']:['#10224a','#ffd23f'];
document.body.style.setProperty('--bg',bg);document.body.style.setProperty('--c',c);secs.forEach((e,j)=>e.classList.toggle('on',j===i));$('views').hidden=mode!=='view'}
$('bar').style.width=i/(S.length-1)*100+'%';
const machine=mode==='view'||mode==='final';for(const n in P){P[n].visible=machine;P[n].position.copy(P[n].userData.ex).multiplyScalar(ex*.7)}
ex+=(open-ex)*.06;C.style.cursor=mode==='view'?'pointer':'default';
C.style.visibility=machine||mode==='pcb'?'visible':'hidden';
pcb(mode==='pcb'||mode==='final'?key:'');
if(mode==='pcb'){const r=Math.max(17,15/cam.aspect);cam.position.set(0,r*.74,r*.67);cam.lookAt(0,0,0)}
else{if(mode==='final'){yaw+=(.25-yaw)*.05;pit+=(.2-pit)*.05;pcb.root.position.set(4.2,3,2);pcb.root.rotation.set(1.2,0,0);pcb.root.scale.setScalar(.6)}
const D=(cam.aspect<1?42:mode==='final'?36:30+14*ex),x=mode==='final'?1.5:0;
cam.position.set(x+D*Math.sin(yaw)*Math.cos(pit),4+D*Math.sin(pit),D*Math.cos(yaw)*Math.cos(pit));cam.lookAt(x,4,0)}
R.render(sc,cam)}
frame();
