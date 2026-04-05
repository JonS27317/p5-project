//Inspired by https://www.youtube.com/watch?v=1qZliMLT52Y - animated heart animation

import {AmbientLight, Color, DirectionalLight, 
        Mesh, PerspectiveCamera, Scene, Vector3, Vector2, 
        WebGLRenderer} from 'three';
import {randFloat} from 'three/src/math/MathUtils';
import  {MeshLineGeometry, MeshLineMaterial} from 'meshline';


const scene = new Scene();
const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1 , 100);

const renderer = new WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


//create geometry points array
const animatedLineGeometryRed = new MeshLineGeometry();

//larger array of points
let arrayPointCt = 25;
let limits = 6; //size limits for the geometry
const geometryPointsRed = []

for (let i = 0; i < arrayPointCt - 3; i ++) {
    const x = randFloat(-limits,limits);
    const y = randFloat(-limits,limits);
    const z = randFloat(-limits,limits);
    geometryPointsRed.push(new Vector3(x,y,z));
}

animatedLineGeometryRed.setPoints(geometryPointsRed, (p) => 1 - p);

const animatedLineMaterialRed = new MeshLineMaterial({
    color: new Color (0xff0000),
    lineWidth: .2,
    resolution: new Vector2(window.innerWidth, window.innerHeight),
    dashArray: 2,
    });

//adjust line material properties 

//makes non-active part of line transparent
animatedLineMaterialRed.transparent = true;  

//make invisible part of line not occlude active line.
animatedLineMaterialRed.depthTest = false;

const animatedLineMeshRed = new Mesh(animatedLineGeometryRed, animatedLineMaterialRed);
scene.add(animatedLineMeshRed);


const animatedLineGeometryGreen = new MeshLineGeometry();
const geometryPointsGreen = []

for (let i = 0; i < arrayPointCt-5; i ++) {
    const x = randFloat(-limits,limits);
    const y = randFloat(-limits,limits);
    const z = randFloat(-limits,limits);
    geometryPointsGreen.push(new Vector3(x,y,z));
}

animatedLineGeometryGreen.setPoints(geometryPointsGreen, (p) => 1 - (1 - p));

const animatedLineMaterialGreen = new MeshLineMaterial({
    color: new Color (0x00ff00),
    lineWidth: .2,
    resolution: new Vector2(window.innerWidth, window.innerHeight),
    dashArray: 2,
    });

//adjust line material properties 

//makes non-active part of line transparent
animatedLineMaterialGreen.transparent = true;  

//make invisible part of line not occlude active line.
animatedLineMaterialGreen.depthTest = false;

const animatedLineMeshGreen = new Mesh(animatedLineGeometryGreen, animatedLineMaterialGreen);
scene.add(animatedLineMeshGreen);

const animatedLineGeometryBlue = new MeshLineGeometry();
const geometryPointsBlue = []

for (let i = 0; i < arrayPointCt; i ++) {
    const x = randFloat(-limits,limits);
    const y = randFloat(-limits,limits);
    const z = randFloat(-limits,limits);
    geometryPointsBlue.push(new Vector3(x,y,z));
}

animatedLineGeometryBlue.setPoints(geometryPointsBlue);

const animatedLineMaterialBlue = new MeshLineMaterial({
    color: new Color (0x0000ff),
    lineWidth: .2,
    resolution: new Vector2(window.innerWidth, window.innerHeight),
    dashArray: 2,
    });

//adjust line material properties 

//makes non-active part of line transparent
animatedLineMaterialBlue.transparent = true;  

//make invisible part of line not occlude active line.
animatedLineMaterialBlue.depthTest = false;

const animatedLineMeshBlue = new Mesh(animatedLineGeometryBlue, animatedLineMaterialBlue);
scene.add(animatedLineMeshBlue);




//set camera position
camera.position.z = 10;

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

    let meshTubeSpeedX = randFloat(0.01, 0.04);
    let meshTubeSpeedY = randFloat(0.01, 0.04);
    let meshTubeSpeedZ = randFloat(0.01, 0.04);

function animate() {
    requestAnimationFrame(animate);


    //animation rates
    animatedLineMaterialRed.dashOffset -=0.00045;
    animatedLineMaterialGreen.dashOffset -=0.0006;
    animatedLineMaterialBlue.dashOffset -=0.0009;
    
    //rotation speed controls - RED
    animatedLineMeshRed.rotation.x -= 0.005;
    animatedLineMeshRed.rotation.y += 0.005;

     //rotation speed - GREEN
    animatedLineMeshGreen.rotation.x += 0.005;
    animatedLineMeshGreen.rotation.y -= 0.005;

    //rotation speed - Blue   
    animatedLineMeshBlue.rotation.y += 0.005;
    animatedLineMeshBlue.rotation.z -= 0.005;
    
    
    renderer.render(scene, camera);
}


animate();
