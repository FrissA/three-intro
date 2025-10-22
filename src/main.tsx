import "./index.css";
import * as THREE from "three";

import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/Addons.js";

const renderer = new THREE.WebGLRenderer({ alpha: false });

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
new OrbitControls( camera, renderer.domElement );

const color = 0xffffff;
const intensity = 5;
const ambientLight = new THREE.AmbientLight(color, intensity);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff);
scene.add(directionalLight);

const loader = new GLTFLoader();

loader.load(
  "./mateUruguayo.glb",
  function (gltf) {
    scene.add(gltf.scene);
  },
  undefined,
  function (error) {
    console.error(error);
  }
);

renderer.setAnimationLoop(() => {
  renderer.render(scene, camera);
});

// renderer.setAnimationLoop(animate);

//orbit

