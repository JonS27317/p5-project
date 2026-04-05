//import * as THREE from 'three';
import {AmbientLight, BoxGeometry, BufferGeometry, CatmullRomCurve3, Color, CurvePath, DirectionalLight, 
    DoubleSide, 
    Line, LineBasicMaterial, Mesh, MeshPhongMaterial, PerspectiveCamera, PlaneGeometry,
    QuadraticBezierCurve3, Scene, TubeGeometry, Vector3, WebGLRenderer} from 'three';
import { randFloat } from 'three/src/math/MathUtils';


const scene = new Scene();
const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1 , 100);

const renderer = new WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//GROUND PLANE
// const gpColor = new Color(.6, .6, .6); //Neutralized
// const groundGeom = new PlaneGeometry(20000, 20000, 1,1);
// const matGround = new MeshPhongMaterial({
//     color: gpColor,
//     specular: new Color(randFloat(.85, 1), randFloat(.85, 1), randFloat(.85, 1)),
//     wireframe: false,
//     transparent: true,
//     opacity: .25,
//     shininess: randFloat(.8, 5.3),
// });

// const groundMesh = new Mesh(groundGeom, matGround);
// //const anneRadius = 200;

// groundMesh.translateY(-50.2);
// groundMesh.rotateX(-Math.PI/4);
// groundMesh.receiveShadow = true;
// scene.add(groundMesh);
 
//let points1 = new Vector3(0,0,0);

//draw curve path
const v1 = new Vector3(0, 0, 0);
let v2 = new Vector3(randFloat(-2,0), randFloat(-1,1), 0);
const vControl = new Vector3(
    (v1.x + v2.x)/2 +randFloat(-0.5,0.5),
    (v1.y + v2.y)/2 +randFloat(-0.5,0.5),
    (v1.z + v2.z)/2 +randFloat(-0.5,0.5));  //control point
const lineCurve = new QuadraticBezierCurve3(v1, vControl, v2);

const points = lineCurve.getPoints(50);
//let pointsCombined = pointsCombined.concat(points);

//for (let i = 0; i < 20; i++) {
//draw curve path1
let v3 = new Vector3(
    v2.x + randFloat(-.5,.5),
    v2.y + randFloat(-.5,.5), 
    v2.z + randFloat(-.5,.5)); //new end point  
let vControl1 = new Vector3(
    (v2.x + v3.x)/2 +randFloat(-0.5,0.5),
    (v2.y + v3.y)/2 +randFloat(-0.5,0.5),
    (v2.z + v3.z)/2 +randFloat(-0.5,0.5));  //control point
let lineCurve1 = new QuadraticBezierCurve3(v2, vControl1, v3);

let points1 = lineCurve1.getPoints(50);
points1.shift(); //get rid of repeated points in points array

let pointsCombined = points.concat(points1);
v2 = v3;

//}

for (let i = 0; i < 1000; i++) {
//draw curve path2
v3 = new Vector3(
    v2.x + randFloat(-.5,.5),
    v2.y + randFloat(-.5,.5), 
    v2.z + randFloat(-.5,.5)); //new end point  
vControl1 = new Vector3(
    (v2.x + v3.x)/2 +randFloat(-0.5,0.5),
    (v2.y + v3.y)/2 +randFloat(-0.5,0.5),
    (v2.z + v3.z)/2 +randFloat(-0.5,0.5));  //control point
lineCurve1 = new QuadraticBezierCurve3(v2, vControl1, v3);

points1 = lineCurve1.getPoints(50);
points1.shift(); //get rid of repeated points in points array

//console.log(i, v2, v3);

pointsCombined = points.concat(points1);
console.log(i, pointsCombined);
v2 = v3;


}


// console.log(pointsCombined)
const combinedCurve1 = new CatmullRomCurve3(pointsCombined);


//create new geometry
//const lineGeometry =new BufferGeometry().setFromPoints(pointsCombined);

const matTube = new MeshPhongMaterial({ 
    color: 0xCCCCCC,
    side: DoubleSide});

//create the line and add it to the scene
// const curveLine = new Line(lineGeometry, matTube);
// scene.add(curveLine);

const tubePath = new CurvePath();
tubePath.add(lineCurve);
tubePath.add(lineCurve1);

//add tube Mesh
const radius = 0.15;
const tubularSegments = 100;
const radialSegments = 100;
const closed = false;

const tubeGeo = new TubeGeometry(combinedCurve1, tubularSegments, radius, radialSegments, closed);
const meshTube = new Mesh(tubeGeo, matTube);
//meshTube.rotation.y = Math.PI/ 2;
scene.add(meshTube);

// const tubeGeo1 = new TubeGeometry(lineCurve1, tubularSegments, radius, radialSegments, closed);
// const meshTube1 = new Mesh(tubeGeo1, matTube);
// //meshTube1.rotation.y = Math.PI/ 2;
// scene.add(meshTube1);


//draw box in scene
const geometry = new BoxGeometry(1,1,1);
const material = new MeshPhongMaterial({ 
    color: 0xCCCCCC});
const cube = new Mesh(geometry, material);
cube.castShadow = true;
//scene.add(cube);  //draw cube in scene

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

    let meshTubeSpeedX = randFloat(0.01, 0.04);
    let meshTubeSpeedY = randFloat(0.01, 0.04);
    let meshTubeSpeedZ = randFloat(0.01, 0.04);

function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // meshTube.rotation.x -= 0.01;
    // meshTube.rotation.y += 0.01;
    
    // if (meshTube.position.x > 2 || meshTube.position.x < -2  ) {
    //     meshTubeSpeedX *= -1};

    // if (meshTube.position.y > 2 || meshTube.position.y < -2  ) {
    //     meshTubeSpeedY *= -1};
        
    // if (meshTube.position.z > 2 || meshTube.position.z < -2  ) {
    //     meshTubeSpeedZ *= -1};

    // meshTube.position.x += meshTubeSpeedX;
    // meshTube.position.y += meshTubeSpeedY;
    // meshTube.position.z += meshTubeSpeedZ;
    renderer.render(scene, camera);
}


animate();
