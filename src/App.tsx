import { Canvas } from "@react-three/fiber";

import Box from "./threeComponents/Box";

function App() {
  return (
    <div style={{ width: window.innerWidth, height: window.innerHeight }}>
      <Canvas
        flat
        camera={{
          fov: 75,
          aspect: window.innerWidth / window.innerHeight,
          near: 0.1,
          far: 1000,
          position: [0, 0, 5],
        }}
      >
        <Box />
        <ambientLight intensity={0.5} color={0xffffff} />
      </Canvas>
    </div>
  );
}

export default App;

// import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
// const {scene: result} = useLoader(GLTFLoader, "/mateUruguayo.glb");
// <primitive object={result} position={[2, 0, 0]} />

// import { useGLTF } from "@react-three/drei";
// const { scene: result } = useGLTF("/mateUruguayo.glb")
