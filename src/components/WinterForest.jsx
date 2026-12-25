import { useMemo, useRef } from 'react'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

function Pine({ position, scale = 1, tint = '#102e36' }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, 0.65, 0]} castShadow><cylinderGeometry args={[0.08, 0.13, 1.3, 7]} /><meshStandardMaterial color="#392f2a" /></mesh>
    {[0.7, 1.2, 1.7].map((y, i) => <mesh key={i} position={[0, y, 0]} castShadow receiveShadow><coneGeometry args={[0.72 - i * 0.15, 1.15, 8]} /><meshStandardMaterial color={tint} roughness={0.94} /></mesh>)}
    <mesh position={[0, 1.25, 0]} scale={[0.75, 0.08, 0.75]}><sphereGeometry args={[0.78, 12, 8]} /><meshStandardMaterial color="#d8e8ef" roughness={1} /></mesh>
  </group>
}

function SnowCabin({ position, scale = 1 }) {
  const smoke = useRef()
  useFrame(({ clock }) => { if (smoke.current) { smoke.current.position.y = 2.65 + Math.sin(clock.elapsedTime * 0.8) * 0.12; smoke.current.scale.setScalar(0.8 + Math.sin(clock.elapsedTime * 0.6) * 0.08) } })
  return <group position={position} scale={scale}>
    <mesh position={[0, 0.75, 0]} castShadow><boxGeometry args={[2.2, 1.5, 1.8]} /><meshStandardMaterial color="#493b36" roughness={0.95} /></mesh>
    <mesh position={[0, 1.62, 0]} rotation={[0, 0, Math.PI / 4]} scale={[1.58, 1.58, 1]}><boxGeometry args={[1.18, 1.18, 1.92]} /><meshStandardMaterial color="#263d4b" roughness={0.82} /></mesh>
    <mesh position={[0, 2.12, 0]} rotation={[0, 0, Math.PI / 4]} scale={[1.66, 1.66, 1]}><boxGeometry args={[1.18, 0.12, 2.02]} /><meshStandardMaterial color="#e5eef0" roughness={1} /></mesh>
    <mesh position={[0.68, 2.15, -0.55]}><boxGeometry args={[0.3, 0.7, 0.3]} /><meshStandardMaterial color="#443b3a" /></mesh>
    <mesh ref={smoke} position={[0.68, 2.65, -0.55]}><sphereGeometry args={[0.18, 10, 8]} /><meshBasicMaterial color="#d5e5ed" transparent opacity={0.22} /></mesh>
    {[-0.62, 0.62].map(x => <group key={x} position={[x, 0.9, 0.916]}><mesh><boxGeometry args={[0.34, 0.48, 0.035]} /><meshStandardMaterial color="#ffc66e" emissive="#ff9e3c" emissiveIntensity={2.2} /></mesh><pointLight position={[0, 0, 0.35]} intensity={1.2} distance={3} color="#ffb65f" /></group>)}
    <pointLight position={[0, 1.2, 1.5]} intensity={2.2} distance={5} color="#ffbd70" />
  </group>
}

function Lantern({ position }) {
  return <group position={position}>
    <mesh position={[0, .8, 0]}><cylinderGeometry args={[.035, .045, 1.6, 7]} /><meshStandardMaterial color="#26313b" metalness={.7} /></mesh>
    <mesh position={[0, 1.62, 0]}><boxGeometry args={[.28, .36, .28]} /><meshStandardMaterial color="#e8c98d" emissive="#ffbd66" emissiveIntensity={2.3} transparent opacity={.9} /></mesh>
    <pointLight position={[0, 1.62, 0]} intensity={2.5} distance={5} color="#ffc477" />
  </group>
}

export default function WinterForest() {
  const trees = useMemo(() => {
    const arr = []
    for (let i = 0; i < 54; i++) {
      const side = i % 2 ? 1 : -1
      const z = -3 - (i % 9) * 2.8
      const x = side * (4.1 + Math.floor(i / 2) % 6 * 2.0)
      arr.push({ position: [x, -1.75, z], scale: 0.62 + (i % 5) * 0.17, tint: i % 3 === 0 ? '#153b45' : '#102f37' })
    }
    return arr
  }, [])
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.85, -7]} receiveShadow><planeGeometry args={[100, 100]} /><meshStandardMaterial color="#dceaf0" roughness={0.98} /></mesh>
    <SnowCabin position={[-10.5, -1.85, -12]} scale={1.25} />
    <SnowCabin position={[11.5, -1.85, -19]} scale={0.9} />
    {trees.map((t, i) => <Pine key={i} {...t} />)}
    {[-5.8, 5.8].map((x, i) => <Lantern key={i} position={[x, -1.85, 1.5]} />)}
    <mesh position={[0, 2.4, -24]} scale={[18, 7, 1]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#172f48" roughness={1} /></mesh>
    <mesh position={[-8, 8, -20]}><sphereGeometry args={[1.2, 32, 32]} /><meshBasicMaterial color="#dcecff" /></mesh>
    <Float speed={.5} rotationIntensity={.04} floatIntensity={.08}><mesh position={[0, 5.2, -17]}><torusGeometry args={[1.4, .018, 6, 90]} /><meshBasicMaterial color="#b9d8e8" transparent opacity={.18} /></mesh></Float>
  </>
}
