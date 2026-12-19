import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * 自由视角：把 OrbitControls 挂在 canvas 上，只有在「自由视角」开启时才接管相机。
 * 关掉后交还给 CameraRig，并让它按当前单元重新落位，避免出现视角跳变。
 */
export class FreeLook {
  constructor(camera, canvas) {
    this.camera = camera
    this.active = false

    this.controls = new OrbitControls(camera, canvas)
    this.controls.autoRotate = false
    this.controls.autoRotateSpeed = 0.22
    this.idleMs = 4000
    this.lastInput = 0

    this.controls.addEventListener('start', () => {
      this.controls.autoRotate = false
      this.lastInput = performance.now()
    })
    this.controls.addEventListener('end', () => {
      this.lastInput = performance.now()
    })

    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.06
    this.controls.rotateSpeed = 0.55
    this.controls.zoomSpeed = 0.7
    this.controls.panSpeed = 0.5
    this.controls.minDistance = 3.2
    this.controls.maxDistance = 18
    this.controls.minPolarAngle = Math.PI * 0.15
    this.controls.maxPolarAngle = Math.PI * 0.52
    this.controls.target.set(0, 2.2, 0)
    this.controls.enabled = false
    this.controls.update()
  }

  enter(target = null) {
    if (target) this.controls.target.copy(target)
    this.controls.enabled = true
    this.active = true
    this.controls.autoRotate = true
    this.lastInput = performance.now()
    this.controls.update()
  }

  exit() {
    this.controls.enabled = false
    this.controls.autoRotate = false
    this.active = false
  }

  toggle(target) {
    if (this.active) this.exit()
    else this.enter(target)
    return this.active
  }

  update() {
    if (!this.active) return
    // 手停下来几秒后恢复缓慢自转，模拟示例里的 autoRotate
    if (!this.controls.autoRotate && performance.now() - this.lastInput > this.idleMs) {
      this.controls.autoRotate = true
    }
    this.controls.update()
  }

  dispose() {
    this.controls.dispose()
  }
}
