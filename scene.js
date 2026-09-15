// Optional enhancement: the page and quotation demo work without WebGL.
const host=document.querySelector('#architecture');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(host&&!motion.matches){
 try{
  const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(32,host.clientWidth/host.clientHeight,.1,100);camera.position.set(7,5,8);camera.lookAt(0,0,0);
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(host.clientWidth,host.clientHeight);host.appendChild(renderer.domElement);
  const structure=new THREE.Group();scene.add(structure);const material=new THREE.LineBasicMaterial({color:0x985f3c,transparent:true,opacity:.85});
  const geometries=[];function block(x,y,z,w,h,d){const box=new THREE.BoxGeometry(w,h,d);const edges=new THREE.EdgesGeometry(box);box.dispose();geometries.push(edges);const line=new THREE.LineSegments(edges,material);line.position.set(x,y,z);structure.add(line);}
  for(let level=0;level<3;level++){block(0,level-1,0,3.4,.08,2.2);for(const x of [-1.6,0,1.6])for(const z of [-1,1])block(x,level-.5,z,.08,1,.08);}block(0,2,0,3.4,.08,2.2);block(0,-1.2,0,4.3,.08,3.1);
  let pointerX=0,pointerY=0,visible=true,frame=0;document.querySelector('.hero').addEventListener('pointermove',e=>{pointerX=(e.clientX/innerWidth-.5)*.2;pointerY=(e.clientY/innerHeight-.5)*.1;},{passive:true});
  function render(){frame=0;if(!visible||document.hidden||motion.matches)return;structure.rotation.y+=(pointerX+scrollY*.0003-structure.rotation.y)*.03;structure.rotation.x+=(pointerY-structure.rotation.x)*.03;renderer.render(scene,camera);frame=requestAnimationFrame(render);}
  function resume(){if(!frame)render();}new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resume();}).observe(host);document.addEventListener('visibilitychange',resume);motion.addEventListener('change',resume);
  new ResizeObserver(()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);}).observe(host);
 }catch{host.style.display='none';}
}
