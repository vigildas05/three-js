import * as THREE from 'three';
import { PerspectiveCamera } from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';
const canvas = document.getElementById('canvas'); //acts as a rendering surface for threejs scene.

//1.scene
const scene = new THREE.Scene();
scene.background=new THREE.Color('rgb(244, 246, 242)');

//2.camera
const camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000)
camera.position.set(3,3,3);

//3.object=geometry + material

const loader = new GLTFLoader()
let car;
loader.load("lamborghini-aventadortm/source/Lamborghini Avetador.glb",function(glb)
{
    car = glb.scene;
    scene.add(car)
    car.scale.set(0.5,0.5,0.5)
},
undefined, // Optional: progress callback
function (error) {
    console.error('An error occurred while loading the GLB file:', error);
});

const Boxgeometry = new THREE.BoxGeometry(4,0.1,4);
const Boxmaterial= new THREE.MeshStandardMaterial({color:' #B4B4B3', emmissive:' #B4B4B3'});
const box = new THREE.Mesh(Boxgeometry,Boxmaterial);
box.position.y=-0.5;

// scene.add(box);

//4.light

const light = new THREE.DirectionalLight(0xffffff,10);
light.position.set(10,10,10);
scene.add(light);

//5.renderer

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

//6.orbit controls
const controls = new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;
controls.dampingFactor=0.01;
controls.enableZoom=true;
controls.enablePan=true;

//7.Add animations
function animate(){
    requestAnimationFrame(animate);

    // car.rotation.x+=0.01;
    car.rotation.y+=0.01;
``
    // box.rotation.y += 0.005;

    controls.update();

    renderer.render(scene,camera);
}

//8.handle window resizing
window.addEventListener('resize',()=>{
    camera.aspect=window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth,window.innerHeight);
})

animate()