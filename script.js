// Lightweight procedural Three.js aerospace-inspired hero object. No external model downloads.
(() => {
 const canvas=document.querySelector('#hero3d');
 if(canvas && window.THREE){
  const scene=new THREE.Scene(); scene.fog=new THREE.FogExp2(0x07111f,.045);
  const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,100);camera.position.set(0,1.2,9);
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;
  scene.add(new THREE.AmbientLight(0x8abbd0,1.15));
  const key=new THREE.DirectionalLight(0x8beaff,2.2);key.position.set(4,5,6);scene.add(key);
  const rim=new THREE.PointLight(0x167dce,3,18);rim.position.set(-4,-2,3);scene.add(rim);
  const group=new THREE.Group();scene.add(group);
  const metal=new THREE.MeshStandardMaterial({color:0x7898ad,metalness:.82,roughness:.27});
  const dark=new THREE.MeshStandardMaterial({color:0x102c40,metalness:.7,roughness:.3});
  const cyan=new THREE.MeshStandardMaterial({color:0x27bde6,metalness:.6,roughness:.25,emissive:0x07364c});
  // Abstract aerodynamic wing / fuselage assembly as decorative engineering geometry.
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,4.5,32),metal);body.rotation.z=Math.PI/2;group.add(body);
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.22,.9,32),metal);nose.rotation.z=-Math.PI/2;nose.position.x=2.65;group.add(nose);
  const wingShape=new THREE.Shape();wingShape.moveTo(-1.9,-.2);wingShape.lineTo(.9,-.95);wingShape.lineTo(2.15,-.72);wingShape.lineTo(.4,.22);wingShape.lineTo(-1.9,.2);wingShape.closePath();
  const wingGeo=new THREE.ExtrudeGeometry(wingShape,{depth:.07,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.035});
  const wing=new THREE.Mesh(wingGeo,dark);wing.rotation.x=Math.PI/2;wing.position.y=-.08;group.add(wing);
  const tailShape=new THREE.Shape();tailShape.moveTo(-1.8,-.12);tailShape.lineTo(-.9,-.48);tailShape.lineTo(-.45,.12);tailShape.lineTo(-1.8,.12);tailShape.closePath();
  const tail=new THREE.Mesh(new THREE.ExtrudeGeometry(tailShape,{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),cyan);tail.rotation.x=Math.PI/2;tail.position.y=.1;group.add(tail);
  for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.39+i*.09,.012,8,64),cyan);ring.rotation.y=Math.PI/2;ring.position.x=-1.8-i*.18;group.add(ring);}
  const wire=new THREE.LineSegments(new THREE.EdgesGeometry(wingGeo),new THREE.LineBasicMaterial({color:0x3cc9ed,transparent:true,opacity:.42}));wire.rotation.copy(wing.rotation);wire.position.copy(wing.position);group.add(wire);
  group.position.set(1.1,.15,0);group.rotation.set(.2,-.3,-.12);group.scale.setScalar(1.05);
  // Secondary aircraft: two compact jet silhouettes crossing on offset animated paths.
  function makeJet(){
   const jet=new THREE.Group();
   const fus=new THREE.Mesh(new THREE.CylinderGeometry(.075,.13,2.15,16),metal);fus.rotation.z=Math.PI/2;jet.add(fus);
   const tip=new THREE.Mesh(new THREE.ConeGeometry(.075,.42,16),metal);tip.rotation.z=-Math.PI/2;tip.position.x=1.28;jet.add(tip);
   const ws=new THREE.Shape();ws.moveTo(-.65,-.12);ws.lineTo(.28,-.62);ws.lineTo(.88,-.48);ws.lineTo(.18,.13);ws.lineTo(-.65,.12);ws.closePath();
   const w=new THREE.Mesh(new THREE.ExtrudeGeometry(ws,{depth:.035,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),dark);w.rotation.x=Math.PI/2;jet.add(w);
   const tail=new THREE.Mesh(new THREE.BoxGeometry(.38,.04,.55),cyan);tail.position.x=-.75;jet.add(tail);
   return jet;
  }
  const jetA=makeJet(),jetB=makeJet();scene.add(jetA,jetB);
  // Sleek missile-shaped visual element trailing the jets; kept as a stylised portfolio motif.
  const missile=new THREE.Group();
  const missileBody=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,2.15,24),new THREE.MeshStandardMaterial({color:0xc3d3dc,metalness:.88,roughness:.22}));missileBody.rotation.z=Math.PI/2;missile.add(missileBody);
  const missileNose=new THREE.Mesh(new THREE.ConeGeometry(.105,.48,24),new THREE.MeshStandardMaterial({color:0x9fb5c2,metalness:.85,roughness:.2}));missileNose.rotation.z=-Math.PI/2;missileNose.position.x=1.3;missile.add(missileNose);
  const finMat=new THREE.MeshStandardMaterial({color:0x2c8eb2,metalness:.65,roughness:.3});
  for(let i=0;i<4;i++){const fin=new THREE.Mesh(new THREE.BoxGeometry(.48,.035,.24),finMat);fin.position.x=-.72;fin.rotation.x=i*Math.PI/2;missile.add(fin);}
  const flagStripe=new THREE.Mesh(new THREE.CylinderGeometry(.108,.108,.13,24),new THREE.MeshStandardMaterial({color:0x24a86b,metalness:.35}));flagStripe.rotation.z=Math.PI/2;flagStripe.position.x=-.25;missile.add(flagStripe);
  scene.add(missile);
  // Keep missiles visibly smaller than the jets and use the same formation speed.
  missile.scale.setScalar(.48);
  const missileTwo=missile.clone(true);missileTwo.scale.setScalar(.42);scene.add(missileTwo);
  // Left-side turbine blueprint: restrained wireframe, behind the typography.
  const turbine=new THREE.Group();
  const torus=new THREE.Mesh(new THREE.TorusGeometry(1.18,.018,8,80),new THREE.MeshBasicMaterial({color:0x2caed8,wireframe:true,transparent:true,opacity:.5}));turbine.add(torus);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.18,32),new THREE.MeshBasicMaterial({color:0x54c9e9,wireframe:true,transparent:true,opacity:.65}));hub.rotation.x=Math.PI/2;turbine.add(hub);
  for(let i=0;i<14;i++){const blade=new THREE.Mesh(new THREE.BoxGeometry(.075,.88,.035),new THREE.MeshBasicMaterial({color:0x3bbde6,wireframe:true,transparent:true,opacity:.62}));blade.position.y=.68;blade.rotation.z=i*Math.PI*2/14;turbine.add(blade);}
  turbine.position.set(-4.25,.15,-.9);turbine.scale.setScalar(1.25);scene.add(turbine);

  const particles=new THREE.BufferGeometry(),count=240,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*15;positions[i*3+1]=(Math.random()-.5)*8;positions[i*3+2]=(Math.random()-.5)*8-2;}
  particles.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const points=new THREE.Points(particles,new THREE.PointsMaterial({color:0x54c9e9,size:.018,transparent:true,opacity:.6}));scene.add(points);
  let mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5)});
  const clock=new THREE.Clock();
  function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();tx+=(mx-tx)*.025;ty+=(my-ty)*.025;group.rotation.y=-.3+tx*.22+Math.sin(t*.22)*.04;group.rotation.x=.2+ty*.13;group.rotation.z=-.12+Math.sin(t*.3)*.025;group.position.y=.15+Math.sin(t*.55)*.08;
   // All four aircraft objects travel continuously left-to-right at one shared linear speed.
   // Their fixed X offsets keep both small missiles trailing the two jets throughout the loop.
   const progress=(t%12)/12;
   const travel=-8.5+progress*17;
   jetA.position.set(travel,1.15+Math.sin(t*.45)*.035,-.3);jetA.rotation.set(.12,.12,-.035);
   jetB.position.set(travel-2.0,-.25-Math.sin(t*.45)*.035,.35);jetB.rotation.set(-.12,-.08,.035);
   jetA.rotation.y=.12;jetB.rotation.y=-.12;
   missile.position.set(travel-4.0,-1.2,-.55);missile.rotation.z=.015;
   missileTwo.position.set(travel-6.0,-1.85,-.7);missileTwo.rotation.z=.015;
   turbine.rotation.z=-t*.08;turbine.rotation.y=Math.sin(t*.25)*.12;
   points.rotation.y=t*.012;renderer.render(scene,camera);}
  animate();
  addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
 }
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 document.querySelectorAll('[data-project]').forEach(card=>{
  const toggle=card.querySelector('.details-toggle'),expand=card.querySelector('.expand-btn');
  const open=()=>{card.classList.toggle('open');if(toggle){toggle.innerHTML=card.classList.contains('open')?'Hide technical details <span>−</span>':'View technical details <span>＋</span>';}};
  toggle?.addEventListener('click',open);expand?.addEventListener('click',open);
 });
 const lightbox=document.querySelector('.lightbox'),lightImg=lightbox?.querySelector('img');
 document.querySelectorAll('.project-visual img,.gallery img').forEach(img=>img.addEventListener('click',()=>{lightImg.src=img.src;lightImg.alt=img.alt;lightbox.classList.add('show');}));
 const close=()=>lightbox?.classList.remove('show');
 lightbox?.querySelector('.lightbox-close')?.addEventListener('click',close);lightbox?.addEventListener('click',e=>{if(e.target===lightbox)close();});
 addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 document.querySelector('#year').textContent=new Date().getFullYear();
})();