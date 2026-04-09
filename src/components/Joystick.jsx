import { useGLTF, ContactShadows } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

const MODEL_URL = `${import.meta.env.BASE_URL}models/controller.glb`

function easeInOut(t) { return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t }

function lerp4(a, b, c, d, t) {
  if (t <= 1/3) { const e = easeInOut(t * 3);          return a + (b - a) * e }
  if (t <= 2/3) { const e = easeInOut((t - 1/3) * 3); return b + (c - b) * e }
  const e = easeInOut((t - 2/3) * 3); return c + (d - c) * e
}

const FRAMES = [
  { rotY:  0.0468, rotX:  0.0484, rotZ:  0.0000, posX:  1.30, posY:  1.30, scale: 56.50 },
  { rotY:  0.1571, rotX: -0.1571, rotZ: -1.4835, posX: -2.20, posY: -0.20, scale: 45.15 },
  { rotY: -0.9000, rotX:  0.1200, rotZ:  0.6000, posX:  2.40, posY:  0.70, scale: 52.00 },
  { rotY: -0.0032, rotX: -0.5236, rotZ:  0.0000, posX:  1.35, posY:  0.80, scale: 82.00 },
]

function Joystick({ scrollProgress }) {
  const { scene } = useGLTF(MODEL_URL)
  const groupRef = useRef()
  const startTime = useRef(null)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    if (startTime.current === null) startTime.current = clock.elapsedTime
    const elapsed = clock.elapsedTime - startTime.current

    // Entrance animation: 1.4s scale + fade in from below
    const ENTER_DUR = 1.4
    const enterP = Math.min(elapsed / ENTER_DUR, 1)
    const enterE = easeInOut(enterP)
    const entranceScale = 0.3 + enterE * 0.7
    const entranceY    = (1 - enterE) * -1.5  // rises up from below

    const t = scrollProgress.get()
    const f = FRAMES
    const idleWeight = 1 - Math.min(t * 5, 1)
    const idle = Math.sin(clock.elapsedTime * 0.4) * 0.05 * idleWeight
    groupRef.current.rotation.y = lerp4(f[0].rotY, f[1].rotY, f[2].rotY, f[3].rotY, t) + idle
    groupRef.current.rotation.x = lerp4(f[0].rotX, f[1].rotX, f[2].rotX, f[3].rotX, t)
    groupRef.current.rotation.z = lerp4(f[0].rotZ, f[1].rotZ, f[2].rotZ, f[3].rotZ, t)
    groupRef.current.position.x = lerp4(f[0].posX, f[1].posX, f[2].posX, f[3].posX, t)
    groupRef.current.position.y = lerp4(f[0].posY, f[1].posY, f[2].posY, f[3].posY, t) + entranceY
    groupRef.current.position.z = 0
    groupRef.current.scale.setScalar(lerp4(f[0].scale, f[1].scale, f[2].scale, f[3].scale, t) * entranceScale)

    // Fade out entering bento grid, fade back in approaching reviews
    const FADE_OUT_START = 0.42, FADE_OUT_END = 0.56
    const FADE_IN_START  = 0.78, FADE_IN_END  = 0.92
    let opacity
    if      (t < FADE_OUT_START) opacity = enterE
    else if (t < FADE_OUT_END)   opacity = 1 - easeInOut((t - FADE_OUT_START) / (FADE_OUT_END - FADE_OUT_START))
    else if (t < FADE_IN_START)  opacity = 0
    else if (t < FADE_IN_END)    opacity = easeInOut((t - FADE_IN_START) / (FADE_IN_END - FADE_IN_START))
    else                          opacity = 1

    groupRef.current.traverse(child => {
      if (child.isMesh) {
        child.material.transparent = true
        child.material.opacity = opacity
      }
    })
  })

  return (
    <>
      <directionalLight position={[10, 10, 5]} intensity={2} color="#a855f7" />
      <pointLight position={[-10, -10, -5]} intensity={5} color="#3b82f6" />
      <ContactShadows position={[0, -1, 0]} opacity={0.3} scale={8} blur={3} frames={1} />
      <group ref={groupRef}>
        <primitive object={scene} rotation={[Math.PI / 2, Math.PI, 0]} />
      </group>
    </>
  )
}

export default Joystick

useGLTF.preload(MODEL_URL)
