import { Canvas } from '@react-three/fiber'
import { Edges, Float } from '@react-three/drei'
import { Suspense, useMemo } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
}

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

// 섹션 경계에 "떠 있는" 와이어프레임 도형. 앵커 height:0 → 레이아웃 공간을 잡아먹지 않고
// 위아래 섹션에 걸쳐 오버레이된다. side로 좌/우, scale/w/h로 크기 조절.
export default function SectionDecor({
  side = 'right',
  geo = 'icosa',
  color = '#6c8cff',
  scale = 1,
  w = 340,
  h = 320,
}) {
  const reduced = useMemo(() => prefersReducedMotion(), [])

  return (
    <div className="section-decor-anchor" aria-hidden="true">
      <div
        className={`section-decor-canvas section-decor-${side}`}
        style={{ width: w, height: h }}
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
          <Suspense fallback={null}>
            <Float
              speed={reduced ? 0 : 1.2}
              rotationIntensity={reduced ? 0 : 1.3}
              floatIntensity={reduced ? 0 : 1}
            >
              <mesh scale={scale}>
                <Geometry geo={geo} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                <Edges color={color} threshold={1} />
              </mesh>
            </Float>
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
}
