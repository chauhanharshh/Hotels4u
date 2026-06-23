'use client'

import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment'

export default function ThreeDModel() {
  const containerRef = useRef(null)
  const canvasWrapperRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    let width = 320
    let height = 320

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)
    camera.position.z = 4.5
    camera.updateProjectionMatrix()

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    })
    renderer.setSize(320, 320)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // PMREM Generator for environment map
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    pmremGenerator.compileEquirectangularShader()
    const neutralEnvironment = pmremGenerator.fromScene(new RoomEnvironment()).texture
    scene.environment = neutralEnvironment
    scene.environmentIntensity = 1.0

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.2)
    directionalLight.position.set(3, 5, 3)
    scene.add(directionalLight)

    // Loader
    const loader = new GLTFLoader()
    let model

    loader.load(
      '/logo_3d.glb',
      (gltf) => {
        model = gltf.scene

        const goldMaterial = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#B8860B'),
          metalness: 0.0,
          roughness: 0.8,
          emissive: new THREE.Color('#B8860B'),
          emissiveIntensity: 0.02,
          envMapIntensity: 0.0
        })

        model.traverse((child) => {
          if (child.isMesh) {
            child.material = goldMaterial
          }
        })

        // Compute bounding box for precise centering and scaling
        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())

        // Center the model at origin
        model.position.sub(center)

        // Scale to fill ~80% of the canvas
        const maxDim = Math.max(size.x, size.y, size.z)
        const scaleFactor = 3.0 / maxDim
        model.scale.set(scaleFactor, scaleFactor, scaleFactor)

        scene.add(model)
      },
      undefined,
      (error) => console.error('Error loading GLB:', error)
    )

    // Animation Loop
    let animationFrameId
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      if (model) {
        // Reverted to original rotation direction
        model.rotation.y += 0.002
      }
      renderer.render(scene, camera)
    }
    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      renderer.dispose()
      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose()
          if (object.material.isMaterial) {
            cleanMaterial(object.material)
          } else {
            for (const material of object.material) {
              cleanMaterial(material)
            }
          }
        }
      })
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }

    function cleanMaterial(material) {
      material.dispose()
      for (const key of Object.keys(material)) {
        if (material[key] && typeof material[key].dispose === 'function') {
          material[key].dispose()
        }
      }
    }
  }, [])

  return (
    <div
      ref={canvasWrapperRef}
      className="relative flex items-center justify-center"
      style={{
        width: '320px',
        height: '320px',
        zIndex: 1,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 0 10px rgba(201, 168, 76, 0.15))'
      }}
    >
      <div
        ref={containerRef}
        className="w-full h-full"
        style={{ userSelect: 'none' }}
      />
    </div>
  )
}



