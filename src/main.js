import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const canvas=document.querySelector('#view');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.18;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x101426);
scene.fog=new THREE.Fog(0x101426,13,28);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,100);
camera.position.set(7.6,5.4,9.5);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,2.1,0);
controls.enableDamping=true; controls.dampingFactor=.06;
controls.minDistance=5; controls.maxDistance=17;
controls.maxPolarAngle=Math.PI*.49;

scene.add(new THREE.HemisphereLight(0x9daedb,0x4a3024,1.05));
const warm=new THREE.PointLight(0xffb45f,95,13); warm.position.set(-2,4.8,1); warm.castShadow=true; scene.add(warm);
const treeGlow=new THREE.PointLight(0xffc879,42,7); treeGlow.position.set(2.1,2.2,-1.8); scene.add(treeGlow);
const candleLight=new THREE.PointLight(0xffa94f,18,4); candleLight.position.set(-2.8,1.1,1.3); scene.add(candleLight);

const mat=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const wood=mat(0x65402b), wall=mat(0x55443e), cream=mat(0xd8c7a9), dark=mat(0x242633), red=mat(0x8e2732), green=mat(0x244b3b), gold=mat(0xc99a45,.35,.65);
function box(w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
function cyl(rt,rb,h,m,x,y,z,n=12){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o}
function sphere(r,m,x,y,z){const o=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o}

// Wooden floor and cozy room shell
box(12,.22,10,wood,0,-.12,0);
for(let i=0;i<12;i++){const line=box(11.9,.008,.012,mat(0x3e291f),0,.002,-4.5+i*.82);line.receiveShadow=true}
box(12,6,.22,wall,0,3,-5);
box(.22,6,10,wall,-6,3,0); box(.22,6,10,wall,6,3,0);
// Window frame, night glass and snowy view
const glass=new THREE.MeshStandardMaterial({color:0x293c69,emissive:0x172b55,emissiveIntensity:.7,roughness:.25});
box(5.5,3.6,.12,mat(0x33251f),0,3.55,-4.82);
box(5.18,3.28,.06,glass,0,3.55,-4.73);
box(.09,3.3,.09,mat(0x6c4932),0,3.55,-4.62);
box(5.2,.09,.09,mat(0x6c4932),0,3.55,-4.62);
box(.08,3.3,.09,mat(0x6c4932),-2.55,3.55,-4.62);
box(.08,3.3,.09,mat(0x6c4932),2.55,3.55,-4.62);
for(let i=0;i<85;i++){const x=(Math.random()-.5)*5.1,y=2.0+Math.random()*3.1; sphere(.018+Math.random()*.025,mat(0xe5e9f5),x,y,-4.57)}
// Curtains
for(const x of [-3.05,3.05]){const c=box(.55,4.1,.25,mat(0x6c2734),x,3.35,-4.48);c.rotation.z=x<0?-.04:.04}

// Large Christmas tree: layered conical boughs
const treeX=2.15,treeZ=-1.8;
cyl(.12,.22, .3,mat(0x5b3824),treeX,.25,treeZ);
for(let i=0;i<5;i++){
 const h=1.05, r=1.18-i*.17, y=.75+i*.58;
 const cone=new THREE.Mesh(new THREE.ConeGeometry(r,h,12),mat(i%2?0x174333:0x20533d));
 cone.position.set(treeX,y,treeZ);cone.castShadow=true;scene.add(cone);
}
const ornaments=[0xd5a34b,0xa72c38,0xe5d7b7,0x6c9a83];
for(let i=0;i<62;i++){
 const y=.65+Math.random()*3.15, a=Math.random()*Math.PI*2;
 const radius=1.05-(y-.65)*.25;
 sphere(.045+Math.random()*.035,mat(ornaments[i%4],.25,.25),treeX+Math.cos(a)*radius,y,treeZ+Math.sin(a)*radius);
}
for(let i=0;i<75;i++){
 const y=.55+Math.random()*3.4,a=i*.62,r=1.12-(y-.55)*.25;
 const bulb=sphere(.025, new THREE.MeshStandardMaterial({color:0xffd58a,emissive:0xffa52e,emissiveIntensity:2}),treeX+Math.cos(a)*r,y,treeZ+Math.sin(a)*r);
}
const star=new THREE.Mesh(new THREE.OctahedronGeometry(.22),new THREE.MeshStandardMaterial({color:0xffd36b,emissive:0xffa82b,emissiveIntensity:1.8,metalness:.5}));
star.position.set(treeX,4.25,treeZ);scene.add(star);

// Wrapped presents with ribbons
function gift(x,z,w,h,d,color){
 box(w,h,d,mat(color),x,h/2,z);
 box(w*.13,h+.015,d+.02,gold,x,h/2,z);
 box(w+.02,h+.015,d*.13,gold,x,h/2,z);
 const bow=sphere(.09,gold,x,h+.08,z); bow.scale.set(1,.55,1);
}
gift(1.05,-.9,.85,.48,.72,0x9a2632);gift(2.9,-.95,.72,.65,.62,0x315c48);
gift(1.55,-2.65,.62,.42,.6,0xd6b987);gift(2.8,-2.55,.55,.8,.55,0x8e2732);
gift(3.15,-1.7,.45,.38,.48,0x344d70);

// Rug
const rug=box(5,.035,3.4,mat(0x87323b),0,.02,1.35);rug.rotation.y=-.08;
for(let x=-2.2;x<=2.2;x+=.22)box(.018,.012,3.2,mat(0xd2b68a),x,.045,1.35);
for(let z=-.15;z<2.9;z+=.22)box(4.8,.012,.018,mat(0xd2b68a),0,.046,z);

// Vintage sofa, cushions and coffee table
box(3.3,.65,1.05,mat(0x6b3438),-1.5,.65,2.65);
box(3.3,1.25,.35,mat(0x773c40),-1.5,1.2,3.05);
for(let x=-2.6;x<-.2;x+=.8)box(.65,.48,.75,mat(0xb78d72),x,1.15,2.45);
box(2.2,.18,1.05,wood,-.3,.62,.65);
for(const x of [-1.2,.6])box(.12,.55,.12,wood,x,.3,.65);
box(.45,.08,.45,mat(0x9c6b48),-.4,.78,.6);
cyl(.08,.08,.22,mat(0xf0d9a4),-2.8,.92,1.5);
const flame=new THREE.Mesh(new THREE.ConeGeometry(.045,.16,8),new THREE.MeshBasicMaterial({color:0xffc35c}));
flame.position.set(-2.8,1.1,1.5);scene.add(flame);

// Side table, retro radio and small decor
box(.8,.12,.7,wood,-4.25,.85,1.4);box(.12,.8,.12,wood,-4.25,.4,1.4);
box(.52,.34,.22,mat(0x4a3024),-4.25,1.08,1.4);
box(.35,.18,.025,mat(0xb77c43),-4.25,1.1,1.27);
for(let i=0;i<3;i++)cyl(.025,.025,.08,gold,-4.4+i*.14,1.12,1.24,8);

// Hanging garland along mantel-like shelf
box(2.3,.14,.35,wood,-3.8,2.1,-2.9);
for(let i=0;i<13;i++){const x=-4.85+i*.18;sphere(.11,mat(i%2?0x24513c:0x315e42),x,2.0-Math.sin(i/12*Math.PI)*.24,-2.68)}
for(let i=0;i<5;i++)sphere(.055,mat(0xd2a34c,.25,.4),-4.7+i*.42,1.9,-2.55);

// Snow outside the window, animated
const snowGeo=new THREE.BufferGeometry(), snowCount=550, snowPos=new Float32Array(snowCount*3);
for(let i=0;i<snowCount;i++){snowPos[i*3]=(Math.random()-.5)*11;snowPos[i*3+1]=Math.random()*8;snowPos[i*3+2]=-4.4-Math.random()*2}
snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPos,3));
const snow=new THREE.Points(snowGeo,new THREE.PointsMaterial({color:0xe8efff,size:.035,transparent:true,opacity:.85}));
scene.add(snow);

// Soft warm practical lamps
const lamp=cyl(.13,.18,.35,mat(0x8d6846),-4.2,2.5,-1.5);
const shade=new THREE.Mesh(new THREE.CylinderGeometry(.32,.18,.42,16),mat(0xe5c99c));shade.position.set(-4.2,2.9,-1.5);scene.add(shade);
const lampLight=new THREE.PointLight(0xffbd72,28,5);lampLight.position.set(-4.2,2.8,-1.5);scene.add(lampLight);

// Small framed nostalgic wall art
box(1.25,1.05,.08,mat(0x9c7546),-4.25,4.35,-4.82);
box(1.08,.88,.035,mat(0x283a46),-4.25,4.35,-4.76);
sphere(.22,mat(0xe1b56f),-4.25,4.35,-4.72);

document.querySelector('#loading').style.display='none';
function animate(){
 requestAnimationFrame(animate);
 const p=snowGeo.attributes.position;
 for(let i=0;i<snowCount;i++){p.array[i*3+1]-=.012+(i%5)*.001;if(p.array[i*3+1]<0)p.array[i*3+1]=8;}
 p.needsUpdate=true;
 controls.update();renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
