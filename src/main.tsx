import "./index.css";
import * as THREE from "three";

const renderer = new THREE.WebGLRenderer();

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);
// cube.position.set(-1, -1, 0);

renderer.render(scene, camera);

// const color = 0xffffff;
// const intensity = 0.5;

// const light = new THREE.DirectionalLight(color, 0.5);
// scene.add(light);

// const ambientLight = new THREE.AmbientLight(color, intensity);
// scene.add(ambientLight);


// function animate() {
//   cube.rotation.x += 0.01;
//   cube.rotation.y = 1;

//   renderer.render(scene, camera);
// }

// renderer.setAnimationLoop(animate);


//orbit


// import { OrbitControls } from "three/examples/jsm/Addons.js";
// new OrbitControls( camera, renderer.domElement );