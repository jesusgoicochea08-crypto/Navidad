import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
varying vec2 vUv;
uniform float uTime;
void main() {
  vUv = uv;
  vec3 p = position;
  p.y += sin(p.x * 2.1 + uTime * 0.28) * 0.32;
  p.y += sin(p.x * 4.2 - uTime * 0.18) * 0.12;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`
const fragmentShader = `
varying vec2 vUv;
uniform float uTime;
void main() {
  float wave = sin(vUv.x * 12.0 + uTime * 0.35) * 0.5 + 0.5;
  float band = smoothstep(0.05, 0.42, vUv.y) * (1.0 - smoothstep(0.62, 0.96, vUv.y));
  float edge = smoothstep(0.0, 0.18, vUv.x) * (1.0 - smoothstep(0.78, 1.0, vUv.x));
  float shimmer = 0.65 + 0.35 * sin(vUv.x * 32.0 + uTime * 1.2);
  vec3 c1 = vec3(0.12, 0.65, 0.62);
  vec3 c2 = vec3(0.25, 0.36, 0.85);
  vec3 color = mix(c1, c2, wave);
  float alpha = band * edge * shimmer * 0.28;
  gl_FragColor = vec4(color, alpha);
}`
export default function Aurora() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) ref.current.material.uniforms.uTime.value = clock.elapsedTime
  })
  return <mesh ref={ref} position={[0, 7.1, -19]} scale={[25, 5.2, 1]}>
    <planeGeometry args={[1, 1, 48, 12]} />
    <shaderMaterial
      transparent
      depthWrite={false}
      side={THREE.DoubleSide}
      vertexShader={vertexShader}
      fragmentShader={fragmentShader}
      uniforms={{ uTime: { value: 0 } }}
    />
  </mesh>
}
