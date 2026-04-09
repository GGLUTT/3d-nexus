import { useGLTF, Environment } from '@react-three/drei'

function Scene() {
  const { scene } = useGLTF('/models/controller.glb')

  return (
    <>
      <Environment preset="city" />
      <primitive object={scene} />
    </>
  )
}

export default Scene
