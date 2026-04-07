import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, MeshDistortMaterial } from '@react-three/drei'

function NeuralSphere() {
  const meshRef = useRef(null)

  useFrame((_, delta) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += delta * 0.28
    meshRef.current.rotation.x = Math.sin(performance.now() * 0.00035) * 0.12
  })

  return (
    <Float speed={1.8} rotationIntensity={0.65} floatIntensity={1.6}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.45, 32]} />
        <MeshDistortMaterial
          color="#8B5CF6"
          roughness={0.12}
          metalness={0.55}
          distort={0.42}
          speed={1.8}
          emissive="#22D3EE"
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  )
}

function HeroCanvas() {
  return (
    <div className="h-[360px] w-full sm:h-[420px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.25, 4.8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#020617']} />
        <fog attach="fog" args={['#020617', 5, 9]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 2, 4]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-2, -1, 2]} intensity={1.8} color="#22D3EE" />

        <NeuralSphere />

        <ContactShadows
          position={[0, -1.95, 0]}
          opacity={0.45}
          scale={7}
          blur={2.6}
          far={3.8}
          resolution={256}
          color="#0f172a"
        />
      </Canvas>
    </div>
  )
}

export default HeroCanvas
