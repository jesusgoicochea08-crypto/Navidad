import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function SnowLayer({ count, size, speedMin, speedMax, depth, opacity, drift, gust }) {
  const points = useRef()
  const data = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const phases = new Float32Array(count)
    const sway = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 38
      positions[i * 3 + 1] = Math.random() * 21 - 3
      positions[i * 3 + 2] = (Math.random() - 0.5) * depth
      speeds[i] = speedMin + Math.random() * (speedMax - speedMin)
      phases[i] = Math.random() * Math.PI * 2
      sway[i] = 0.35 + Math.random() * 1.4
    }
    return { positions, speeds, phases, sway }
  }, [count, depth, speedMin, speedMax])

  useFrame((state, delta) => {
    if (!points.current) return
    const p = points.current.geometry.attributes.position.array
    const time = state.clock.elapsedTime
    const wind = Math.sin(time * 0.22) * drift + Math.sin(time * 0.83) * gust
    for (let i = 0; i < count; i++) {
      const phase = data.phases[i]
      p[i * 3 + 1] -= data.speeds[i] * delta
      p[i * 3] += (wind + Math.sin(time * data.sway[i] + phase) * 0.16) * delta
      p[i * 3 + 2] += Math.cos(time * 0.22 + phase) * delta * 0.04
      if (p[i * 3 + 1] < -3.6) {
        p[i * 3 + 1] = 15 + Math.random() * 7
        p[i * 3] = (Math.random() - 0.5) * 38
        p[i * 3 + 2] = (Math.random() - 0.5) * depth
      }
      if (p[i * 3] > 21) p[i * 3] = -21
      if (p[i * 3] < -21) p[i * 3] = 21
    }
    points.current.geometry.attributes.position.needsUpdate = true
  })

  return <points ref={points} frustumCulled={false}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[data.positions, 3]} /></bufferGeometry>
    <pointsMaterial color="#edf8ff" size={size} transparent opacity={opacity} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
  </points>
}

export default function SnowField({ count = 1800 }) {
  const near = Math.floor(count * 0.2)
  const middle = Math.floor(count * 0.36)
  const far = count - near - middle
  return <>
    <SnowLayer count={far} size={0.022} speedMin={0.28} speedMax={0.7} depth={34} opacity={0.42} drift={0.1} gust={0.12} />
    <SnowLayer count={middle} size={0.045} speedMin={0.55} speedMax={1.1} depth={25} opacity={0.68} drift={0.18} gust={0.22} />
    <SnowLayer count={near} size={0.09} speedMin={0.85} speedMax={1.6} depth={18} opacity={0.86} drift={0.3} gust={0.32} />
  </>
}
