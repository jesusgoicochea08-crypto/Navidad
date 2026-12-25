import { useMemo, useRef, useState } from 'react'
import { Float, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function TreeLayer({ y, radius, height, color }) {
  return <mesh position={[0, y, 0]} castShadow receiveShadow>
    <coneGeometry args={[radius, height, 9, 1]} />
    <meshStandardMaterial color={color} roughness={0.82} metalness={0.04} />
  </mesh>
}

function Ornament({ position, color, index, onClick }) {
  const ref = useRef()
  const [hover, setHover] = useState(false)
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.setScalar(hover ? 1.28 : 1)
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + index) * 0.035
    }
  })
  return <mesh ref={ref} position={position} onClick={(e) => { e.stopPropagation(); onClick(index) }} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
    <sphereGeometry args={[0.105, 20, 20]} />
    <meshStandardMaterial color={color} metalness={0.75} roughness={0.2} emissive={color} emissiveIntensity={hover ? 1.8 : 0.42} />
  </mesh>
}


function Garland() {
  const curve = useMemo(() => {
    const points = []
    for (let i = 0; i <= 240; i++) {
      const t = i / 240
      const y = 0.72 + t * 4.12
      const radius = 1.68 * (1 - t) + 0.06
      const angle = t * Math.PI * 11
      points.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius))
    }
    return new THREE.CatmullRomCurve3(points)
  }, [])
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 260, 0.025, 7, false), [curve])
  return <mesh geometry={geometry}>
    <meshStandardMaterial color="#e6bd70" emissive="#d49b43" emissiveIntensity={0.6} metalness={0.72} roughness={0.25} />
  </mesh>
}

export function ChristmasTree({ onWish, onFinale }) {
  const group = useRef()
  const star = useRef()
  const ornaments = useMemo(() => {
    const arr = []
    const colors = ['#e8c47b', '#b8d9ed', '#d98d83', '#f6e8c7']
    for (let i = 0; i < 38; i++) {
      const t = i / 38
      const y = 0.8 + t * 4.1
      const r = (1 - t) * 1.72 + 0.12
      const angle = i * 2.399
      arr.push({ position: [Math.cos(angle) * r, y, Math.sin(angle) * r], color: colors[i % colors.length], index: i })
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.13) * 0.075
    if (star.current) {
      star.current.rotation.y += delta * 0.45
      star.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.2) * 0.12
    }
  })

  return (
    <group ref={group} position={[0, -1.8, 0]}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.28, 1.2, 12]} />
        <meshStandardMaterial color="#62442e" roughness={1} />
      </mesh>
      <TreeLayer y={1.05} radius={1.75} height={2.5} color="#153e3c" />
      <TreeLayer y={2.05} radius={1.38} height={2.35} color="#1b514a" />
      <TreeLayer y={3.0} radius={1.02} height={2.05} color="#216258" />
      <TreeLayer y={3.8} radius={0.68} height={1.65} color="#2a7161" />
      <Garland />
      {ornaments.map(o => <Ornament key={o.index} {...o} onClick={onWish} />)}
      <mesh position={[0, 4.68, 0]} ref={star} onClick={(e) => { e.stopPropagation(); onFinale() }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'default'}>
        <octahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color="#fff1bd" emissive="#ffc96b" emissiveIntensity={2.8} metalness={0.55} roughness={0.16} />
      </mesh>
      <pointLight position={[0, 4.7, 0]} intensity={18} color="#ffd98b" distance={7} />
      <Sparkles count={65} scale={[4.4, 5.5, 4.4]} size={2.5} speed={0.25} color="#f4dca8" opacity={0.8} />
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.12}>
        <mesh position={[2.25, 0.42, 0.25]} castShadow onClick={(e) => { e.stopPropagation(); onFinale() }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'default'}>
          <boxGeometry args={[0.92, 0.78, 0.82]} />
          <meshStandardMaterial color="#9e3f45" roughness={0.35} metalness={0.1} />
        </mesh>
        <mesh position={[2.25, 0.84, 0.25]}>
          <boxGeometry args={[1, 0.12, 0.9]} />
          <meshStandardMaterial color="#e9c47a" metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh position={[2.25, 0.9, 0.25]}>
          <torusGeometry args={[0.22, 0.045, 8, 24]} />
          <meshStandardMaterial color="#f4d99a" metalness={0.7} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  )
}
