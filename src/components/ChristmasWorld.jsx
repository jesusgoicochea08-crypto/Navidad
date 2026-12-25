import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, AdaptiveEvents, ContactShadows, Environment, Stars } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, Noise, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import SnowField from './SnowField.jsx'
import WinterForest from './WinterForest.jsx'
import Aurora from './Aurora.jsx'
import { ChristmasTree } from './ChristmasTree.jsx'

function CameraMotion() {
  const { camera, pointer } = useThree()
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const cinematicX = Math.sin(t * 0.095) * 0.22
    const cinematicY = Math.sin(t * 0.16) * 0.08
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.72 + cinematicX, 1.65, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 3.05 + pointer.y * 0.26 + cinematicY, 1.5, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 13.5 + Math.sin(t * 0.12) * 0.22, 1.2, delta)
    camera.lookAt(pointer.x * 0.16, 1.05 + pointer.y * 0.1, -1.8)
  })
  return null
}

function FloatingGlints({ count = 90 }) {
  const ref = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 28
      positions[i * 3 + 1] = Math.random() * 8 - 1
      positions[i * 3 + 2] = -3 - Math.random() * 25
    }
    return positions
  }, [count])
  return <points>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[ref, 3]} /></bufferGeometry>
    <pointsMaterial color="#f6dca3" size={0.045} transparent opacity={0.75} sizeAttenuation depthWrite={false} />
  </points>
}

function Scene({ quality, onWish, onFinale }) {
  const low = quality === 'balanced'
  return <>
    <CameraMotion />
    <color attach="background" args={['#061322']} />
    <fog attach="fog" args={['#0b2034', 13, 43]} />
    <ambientLight intensity={0.38} color="#9db9d7" />
    <hemisphereLight skyColor="#b9dcff" groundColor="#172c3b" intensity={0.68} />
    <directionalLight position={[-7, 10, 4]} intensity={2.15} color="#c9e4ff" castShadow={!low} shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <pointLight position={[0, 5, -2]} intensity={34} color="#f5d9a1" distance={18} />
    <pointLight position={[-8, 2, -5]} intensity={22} color="#5b9bd4" distance={20} />
    <pointLight position={[9, 2, -10]} intensity={15} color="#ffbd70" distance={15} />
    <spotLight position={[-5, 8, 5]} target-position={[0, 1, 0]} angle={0.62} penumbra={0.8} intensity={2.1} color="#b9dfff" distance={28} />
    <spotLight position={[6, 7, -3]} target-position={[0, 1, 0]} angle={0.58} penumbra={0.9} intensity={1.6} color="#f4d9a2" distance={25} />
    <Stars radius={85} depth={45} count={low ? 700 : 1700} factor={3} saturation={0.25} fade speed={0.25} />
    <Aurora />
    <WinterForest />
    <ChristmasTree onWish={onWish} onFinale={onFinale} />
    <FloatingGlints count={low ? 45 : 100} />
    <SnowField count={low ? 700 : 2600} />
    <ContactShadows position={[0, -0.01, 0]} opacity={0.42} scale={24} blur={2.5} far={8} color="#06101d" />
    <Environment preset="night" />
    {!low && <EffectComposer multisampling={0}>
      <Bloom intensity={1.25} luminanceThreshold={0.18} luminanceSmoothing={0.24} mipmapBlur />
      <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.00028, 0.00028)} />
      <Noise opacity={0.022} />
      <Vignette eskil={false} offset={0.18} darkness={0.76} />
    </EffectComposer>}
  </>
}

export default function ChristmasWorld({ quality, onWish, onFinale }) {
  return <div className="scene">
    <Canvas shadows dpr={[1, quality === 'balanced' ? 1.2 : 1.75]} camera={{ position: [0, 3.05, 13.5], fov: 42, near: 0.1, far: 100 }} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }} onCreated={({ gl }) => { gl.outputColorSpace = THREE.SRGBColorSpace }}>
      <Suspense fallback={null}>
        <Scene quality={quality} onWish={onWish} onFinale={onFinale} />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
      </Suspense>
    </Canvas>
    <div className="scene-vignette" />
  </div>
}
