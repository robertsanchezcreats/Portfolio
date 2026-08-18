import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles, Text, Line } from '@react-three/drei';

interface Node {
  p: [number, number, number];
  t: string;
}

export default function MiniArchitecture() {
  const nodes: Node[] = [
    { p: [-2.5, 0.8, 0], t: "REACT" },
    { p: [0, 1.6, 0], t: ".NET" },
    { p: [2.5, 0.8, 0], t: "AZURE" },
    { p: [-1.7, -1.25, 0], t: "SQL" },
    { p: [1.7, -1.25, 0], t: "AI" }
  ];

  return (
    <div className="architecture-3d">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        {/* @ts-ignore */}
        <ambientLight intensity={0.7} />
        {/* @ts-ignore */}
        <pointLight position={[0, 3, 4]} intensity={20} color="#66e3c4" />
        <Sparkles count={70} scale={8} size={1.5} color="#7fa8ff" />
        {nodes.map((n) => (
          <Float key={n.t} speed={1} floatIntensity={0.4}>
            {/* @ts-ignore */}
            <mesh position={n.p}>
              {/* @ts-ignore */}
              <icosahedronGeometry args={[0.43, 1]} />
              {/* @ts-ignore */}
              <meshStandardMaterial
                color="#102838"
                emissive="#1e6558"
                emissiveIntensity={0.6}
                metalness={0.8}
                roughness={0.25}
              />
              <Text
                position={[0, -0.8, 0]}
                fontSize={0.18}
                color="#a9bdce"
                anchorX="center"
              >
                {n.t}
              </Text>
              {/* @ts-ignore */}
            </mesh>
          </Float>
        ))}
        {/* @ts-ignore */}
        <Line
          points={nodes.map(n => n.p)}
          color="#66e3c4"
          transparent
          opacity={0.28}
          lineWidth={1}
        />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>
    </div>
  );
}
