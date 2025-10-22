const Box = () => {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={0x00ff00} />
    </mesh>
  );
};

export default Box;

// import { useRef } from 'react';
// import * as THREE from "three";

// import { useFrame } from '@react-three/fiber';

// useThree
//  const meshRef = useRef<THREE.Mesh>(null);
