//import * as THREE from 'three';
import {AmbientLight, BoxGeometry, Color, DirectionalLight, Mesh, MeshBasicMaterial, MeshPhongMaterial, PerspectiveCamera, PlaneGeometry, Scene, WebGLRenderer} from 'three';
import { randFloat } from 'three/src/math/MathUtils';


const scene = new Scene();
const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1 , 100);

const renderer = new WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//GROUND PLANE
const gpColor = new Color(.6, .6, .6); //Neutralized
const groundGeom = new PlaneGeometry(20000, 20000, 1,1);
const groundMat = new MeshPhongMaterial({
    color: gpColor,
    specular: new Color(randFloat(.85, 1), randFloat(.85, 1), randFloat(.85, 1)),
    wireframe: false,
    transparent: true,
    opacity: .25,
    shininess: randFloat(.8, 5.3),
});

const groundMesh = new Mesh(groundGeom, groundMat);
//const anneRadius = 200;

groundMesh.translateY(-50.2);
groundMesh.rotateX(-Math.PI/2);
groundMesh.receiveShadow = true;
scene.add(groundMesh);


const geometry = new BoxGeometry(1,1,1);
const material = new MeshPhongMaterial({ color: 0xCCCCCC});
const cube = new Mesh(geometry, material);
cube.castShadow = true;
scene.add(cube);

camera.position.z = 5;

//add ambient lighting
const ambientTexturesLight = new AmbientLight(new Color(randFloat(.8, .8), randFloat(.8, .8), randFloat(.8, .8)), 
randFloat(.4, .8));
scene.add(ambientTexturesLight);

//add directional lighting
const col1 = new Color(randFloat(.8,1), randFloat(.1, .2), randFloat(.1, .2));
const intensity1 = randFloat(.9, 1);
const light1 = new DirectionalLight(col1, intensity1);
light1.position.set(-20, 100, 50);
scene.add(light1);

//add directional lighting
const col2 = new Color(randFloat(.1,.2), randFloat(.1,.2), randFloat(.8,1));
const intensity2 = randFloat(.9, 1);
const light2 = new DirectionalLight(col2, intensity2);
light2.position.set(50, -100, 50);
scene.add(light2);


function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}


animate();
