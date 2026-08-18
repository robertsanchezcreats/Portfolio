import { Canvas } from '@react-three/fiber';
import { Environment, Float, OrbitControls, Sparkles, TorusKnot, MeshDistortMaterial } from '@react-three/drei';

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 2]}>
      {/* @ts-ignore */}
      <ambientLight intensity={0.55} />
      {/* @ts-ignore */}
      <directionalLight position={[3, 4, 5]} intensity={2.5} />
      {/* @ts-ignore */}
      <pointLight position={[-4, -2, 2]} color="#66e3c4" intensity={25} distance={8} />
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.7}>
        <TorusKnot args={[1.18, 0.3, 160, 28]} rotation={[0.3, 0.2, 0]}>
          <MeshDistortMaterial
            color="#0e2733"
            emissive="#1c806d"
            emissiveIntensity={0.65}
            metalness={0.82}
            roughness={0.18}
            distort={0.22}
            speed={1.5}
          />
        </TorusKnot>
      </Float>
      <Sparkles count={90} scale={8} size={2} speed={0.25} color="#9bead8" />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.45} />
    </Canvas>
  );
}
