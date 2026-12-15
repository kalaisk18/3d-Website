import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

type CamPose = { pos: THREE.Vector3; target: THREE.Vector3 }

const POSES: Record<string, CamPose> = {
  home: { pos: new THREE.Vector3(6.5, 4.2, 7.5), target: new THREE.Vector3(0, 1.3, -0.5) },
  about: { pos: new THREE.Vector3(-0.9, 1.9, 1.1), target: new THREE.Vector3(-0.72, 1.62, -1.35) },
  projects: { pos: new THREE.Vector3(0.9, 1.9, 1.1), target: new THREE.Vector3(0.72, 1.62, -1.35) },
  skills: { pos: new THREE.Vector3(1.6, 2.2, 2.2), target: new THREE.Vector3(0, 1.75, -0.2) },
  education: { pos: new THREE.Vector3(-0.2, 2.0, 2.2), target: new THREE.Vector3(-3.0, 1.6, -1.2) },
  contact: { pos: new THREE.Vector3(2.8, 1.9, 1.4), target: new THREE.Vector3(1.55, 1.05, -0.55) },
}

export function CameraRig({
  controlsRef,
  reducedMotion,
}: {
  controlsRef: RefObject<any>
  reducedMotion: boolean
}) {
  const { camera } = useThree()
  const cameraTarget = useStore((s) => s.cameraTarget)
  const cameraHomeNonce = useStore((s) => s.cameraHomeNonce)
  const anim = useRef<{
    active: boolean
    fromPos: THREE.Vector3
    toPos: THREE.Vector3
    fromTarget: THREE.Vector3
    toTarget: THREE.Vector3
    t: number
    duration: number
  } | null>(null)

  const trigger = (key: string) => {
    const pose = POSES[key] || POSES.home
    const controls = controlsRef.current
    const fromTarget = controls ? controls.target.clone() : new THREE.Vector3(0, 1.3, -0.5)
    anim.current = {
      active: true,
      fromPos: camera.position.clone(),
      toPos: pose.pos.clone(),
      fromTarget,
      toTarget: pose.target.clone(),
      t: 0,
      duration: reducedMotion ? 0.01 : 1.1,
    }
  }

  useEffect(() => {
    if (cameraTarget) {
      trigger(cameraTarget)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraTarget, cameraHomeNonce])

  useFrame((_, delta) => {
    const a = anim.current
    if (!a || !a.active) return
    a.t += delta / a.duration
    const k = Math.min(a.t, 1)
    // smoothstep ease in-out
    const e = k * k * (3 - 2 * k)
    camera.position.lerpVectors(a.fromPos, a.toPos, e)
    const controls = controlsRef.current
    if (controls) {
      controls.target.lerpVectors(a.fromTarget, a.toTarget, e)
      controls.update()
    } else {
      camera.lookAt(new THREE.Vector3().lerpVectors(a.fromTarget, a.toTarget, e))
    }
    if (k >= 1) {
      a.active = false
    }
  })

  return null
}
