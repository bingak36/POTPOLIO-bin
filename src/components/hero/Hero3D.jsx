import { Canvas } from '@react-three/fiber'
import { Edges, Float } from '@react-three/drei'
import { Suspense, useMemo } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
}

// 속은 비고 모서리 선만 보이는 다면체들. 위치/크기/색 제각각.
const SHAPES = [
  { geo: 'icosa', position: [-2.6, 1.1, -1], scale: 1.0, color: '#6c8cff' },
  { geo: 'octa', position: [2.7, 1.4, -1.5], scale: 0.8, color: '#8d6bff' },
  { geo: 'dodeca', position: [2.2, -1.3, -0.5], scale: 0.95, color: '#6c8cff' },
  { geo: 'tetra', position: [-2.9, -1.4, -1.2], scale: 0.75, color: '#8d6bff' },
  { geo: 'icosa', position: [0, 0, -2.5], scale: 1.7, color: '#5566cc' },
  { geo: 'octa', position: [-0.4, 2.0, -2], scale: 0.55, color: '#8d6bff' },
]

function Geometry({ geo }) {
  switch (geo) {
    case 'octa':
      return <octahedronGeometry args={[1, 0]} />
    case 'dodeca':
      return <dodecahedronGeometry args={[1, 0]} />
    case 'tetra':
      return <tetrahedronGeometry args={[1, 0]} />
    case 'icosa':
    default:
      return <icosahedronGeometry args={[1, 0]} />
  }
}

function WireShape({ geo, position, scale, color, reduced }) {
  return (
    <Float
      speed={reduced ? 0 : 1.1}
      rotationIntensity={reduced ? 0 : 1.2}
      floatIntensity={reduced ? 0 : 1}
    >
      <mesh position={position} scale={scale}>
        <Geometry geo={geo} />
        {/* 면은 투명 → 속 빈 느낌. 모서리 선만 렌더 */}
        <meshBasicMaterial transparent opacity={0} />
        <Edges color={color} threshold={1} />
      </mesh>
    </Float>
  )
}

export default function Hero3D() {
  const reduced = useMemo(() => prefersReducedMotion(), [])

  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {SHAPES.map((s, i) => (
            <WireShape key={i} {...s} reduced={reduced} />
          ))}
        </Suspense>
      </Canvas>
    </div>
  )
}
