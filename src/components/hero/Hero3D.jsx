import { Canvas } from '@react-three/fiber'
import { Edges, Float } from '@react-three/drei'
import { Suspense, useMemo } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
}

// 속은 비고 모서리 선만 보이는 다면체들. 중앙(글자)은 비우고 양 사이드에만 작게 배치.
const SHAPES = [
  { geo: 'icosa', position: [-4.0, 1.5, -1], scale: 0.7, color: '#6c8cff' },
  { geo: 'tetra', position: [-4.4, -1.6, -1.2], scale: 0.6, color: '#8d6bff' },
  { geo: 'octa', position: [-3.6, -0.2, -2], scale: 0.5, color: '#5566cc' },
  { geo: 'octa', position: [4.1, 1.7, -1.5], scale: 0.65, color: '#8d6bff' },
  { geo: 'dodeca', position: [4.4, -1.3, -0.5], scale: 0.7, color: '#6c8cff' },
  { geo: 'icosa', position: [3.7, 0.1, -2], scale: 0.5, color: '#5566cc' },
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
        {/* 면은 투명 → 속 빈 느낌. depthWrite:false로 모서리 선 가림 방지 */}
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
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
