function makePCB(T,sc){
const root=new T.Group();root.visible=false;sc.add(root);
const X=px=>px*.0053125-3.825,Z=py=>py*.0053125-2.55,L=v=>v*.0053125;
const img=new Image(),tex=new T.Texture(img);img.onload=()=>tex.needsUpdate=true;img.src=PCB_TEX;tex.anisotropy=8;
const std=(color,m=.2,r=.5)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r});
const edge=std(0x8a9a52),face=new T.MeshStandardMaterial({map:tex,roughness:.45});
const metal=std(0xd5dade,.9,.25),black=std(0x17191b),blue=std(0x1763b5,0,.4),tan=std(0xb08a5a),gold=std(0xc9a24a,.8,.3);
function add(g,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
add(root,new T.BoxGeometry(7.65,.14,5.1),[edge,edge,face,edge,edge,edge],0,-.07,0);
const items={};
function item(k){const g=new T.Group();root.add(g);(items[k]=items[k]||[]).push(g);return g}
const box=(g,cx,cy,w,d,h,m,y=0)=>add(g,new T.BoxGeometry(L(w),h,L(d)),m,X(cx),y+h/2,Z(cy));
const cyl=(g,cx,cy,r,h,m,y=0)=>add(g,new T.CylinderGeometry(L(r),L(r),h,28),m,X(cx),y+h/2,Z(cy));
// borniers
for(const[k,y]of[['pwr',292],['drv',482],['tc',672]]){const g=item(k);box(g,82,y,140,160,.5,blue);for(const d of[-41,41]){cyl(g,80,y+d,26,.06,metal,.5);box(g,80,y+d,40,7,.02,black,.56)}}
// USB-C, module ESP32, puces
let g=item('usb');box(g,421,95,140,100,.28,metal);box(g,421,47,110,6,.16,black,.06);
g=item('esp');box(g,1183,448,262,262,.07,std(0x1c3a2a));box(g,1160,448,190,240,.22,metal,.07);
for(let i=0;i<6;i++)box(g,1295,365+i*33,30,8,.01,gold,.07);
g=item('tc');box(g,285,730,56,80,.14,black);
for(let i=0;i<4;i++)for(const x of[248,322])box(g,x,701+i*19,26,7,.03,metal);
g=item('pwr');box(g,420,283,70,95,.16,black);box(g,462,283,30,56,.04,metal);box(g,220,322,26,30,.09,black);
for(const x of[[409,281],[609,510]]){const p=item('pwr'),c=cyl(p,x[0],x[1],25,L(100),black,0);c.rotation.z=1.5708;c.position.y=.15;const b=cyl(p,x[0]-32,x[1],26,L(12),metal);b.rotation.z=1.5708;b.position.y=.15}
box(item('pwr'),264,391,56,30,.08,tan);
// buzzer, transistors, boutons, connecteurs
g=item('buz');cyl(g,614,398,66,.45,black);cyl(g,614,398,14,.02,std(0x050505),.45);
cyl(g,564,172,20,.4,black,.1);box(g,915,258,26,30,.08,black);
for(const[x,y]of[[788,330],[1043,196],[939,437]]){g=item('ui');box(g,x,y,92,92,.3,metal);cyl(g,x,y,27,.18,black,.3)}
function header(k,xs,ys){const h=item(k);for(const x of xs)for(const y of ys){box(h,x,y,36,36,.16,black);box(h,x,y,10,10,.6,gold,.1)}}
header('ui',[806,844,882,920],[41]);header('usb',[861,899,937],[145,183]);
// composants CMS
const P=(k,list,w,h,m)=>{const p=item(k);for(const[x,y]of list){box(p,x,y,w,h,.07,m);const hor=w>h;for(const s of[-1,1])box(p,x+(hor?s*w/2:0),y+(hor?0:s*h/2),hor?9:w,hor?h:9,.075,metal)}};
P('pwr',[[322,283],[320,318],[369,356]],30,18,tan);P('usb',[[302,63],[539,63]],28,14,black);
P('esp',[[1276,155],[1296,264],[1266,264]],16,28,tan);P('esp',[[870,244],[1276,211],[1163,632],[1212,632],[1250,632]],16,28,black);
P('esp',[[1007,317],[1007,347],[954,351]],28,14,black);P('tc',[[214,758]],16,28,tan);
P('ui',[[633,552]],28,14,black);P('ui',[[1087,632]],16,28,black);P('ui',[[619,522]],28,18,std(0x35d06a));P('ui',[[1124,634]],18,28,std(0xe8403a));
// fils
for(const[col,py,dx]of[[0xf2c618,713,480],[0xd62f2f,631,400],[0xf08a1d,523,200],[0xd62f2f,333,-40],[0x222222,251,-130]]){
add(root,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(X(30),.3,Z(py)),new T.Vector3(X(-90),.55,Z((py+dx)/2+80)),new T.Vector3(X(-230),0,Z(dx+100))]),40,.05,10),std(col,0,.45),0,0,0)}
let u=0;
const f=(key,out)=>{root.visible=!!key;u=out?u+(1-u)*.025:0;
if(out){root.position.set(0,2.4+2.8*u,.4*u);root.scale.setScalar(.3+.5*u);root.rotation.set(.7*u,Math.sin(u*3.14)*.5,0)}else{root.position.set(0,0,0);root.scale.setScalar(1);root.rotation.set(0,0,0)}
for(const k in items)for(const g of items[k])g.position.y+=((key===k?.5:0)-g.position.y)*.1};f.root=root;return f}
