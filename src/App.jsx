import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { useScroll } from 'framer-motion'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import Joystick from './components/Joystick'
import Overlay from './components/Overlay'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()

  return (
    <main className="bg-zinc-950 w-full min-h-screen font-sans text-white relative">
      <div className="fixed inset-0 w-screen h-screen z-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, powerPreference: 'high-performance' }}
          performance={{ min: 0.5 }}
        >
          <Suspense fallback={null}>
            <Environment preset="city" />
            <Joystick scrollProgress={scrollYProgress} />
          </Suspense>
          <EffectComposer>
            <Bloom luminanceThreshold={0.6} luminanceSmoothing={0.7} intensity={0.6} />
          </EffectComposer>
        </Canvas>
      </div>

      <Header />
      <div className="relative z-10 w-full pointer-events-none">
        <Overlay />
      </div>
      <div className="relative z-10 w-full">
        <Footer />
      </div>
    </main>
  )
}

