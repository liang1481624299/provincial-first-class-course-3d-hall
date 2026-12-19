import * as THREE from 'three'

const V_FOV = 55
const PANEL_W = 4.2
const PANEL_H = 2.8
const PANEL_CY = 2.62
const OVERVIEW = { pos: [0, 5.25, 10.8], target: [0, 2.2, -4.4] }

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * 相机运镜：总览 ↔ 单个展区之间的补间飞行，外加小幅拖动环视。
 * 只操作传入的 camera，不碰 renderer / DOM。
 */
export class CameraRig {
  constructor(camera, hall) {
    this.camera = camera
    this.hall = hall

    this.index = -1
    this.aspect = 1
    this.tween = null
    this.lookYaw = 0
    this.lookPitch = 0
    this.dragging = false
    this.lastPointer = null
    this.lift = 0

    this.basePos = new THREE.Vector3(0, 6.4, 12.5)
    this.baseTarget = new THREE.Vector3(0, 2.1, -2.5)
    camera.position.copy(this.basePos)
    camera.lookAt(this.baseTarget)
  }

  /** 按展板尺寸与当前宽高比算出“把整块展板装进画面”的距离 */
  fitDistance() {
    const vFov = THREE.MathUtils.degToRad(V_FOV)
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * this.aspect)
    const distH = PANEL_W / 2 / Math.tan(hFov / 2)
    const distV = PANEL_H / 2 / Math.tan(vFov / 2)
    return THREE.MathUtils.clamp(Math.max(distH, distV) * 1.35, 6.6, 10)
  }

  poseFor(index) {
    if (index < 0) {
      return {
        pos: new THREE.Vector3(
          OVERVIEW.pos[0],
          this.aspect < 1 ? 5.75 : OVERVIEW.pos[1],
          this.aspect < 1 ? 12.9 : OVERVIEW.pos[2],
        ),
        target: new THREE.Vector3(...OVERVIEW.target),
      }
    }

    const zone = this.hall.zones[index]
    const dist = this.fitDistance()
    return {
      pos: zone.anchor.clone().add(zone.normal.clone().multiplyScalar(dist)).add(new THREE.Vector3(0, 2.45, 0)),
      target: zone.anchor
        .clone()
        .add(zone.normal.clone().multiplyScalar(0.22))
        .add(new THREE.Vector3(0, PANEL_CY - 0.08, 0)),
    }
  }

  focus(index, { immediate = false } = {}) {
    const pose = this.poseFor(index)
    this.index = index
    this.lookYaw = 0
    this.lookPitch = 0

    if (immediate) {
      this.basePos.copy(pose.pos)
      this.baseTarget.copy(pose.target)
      this.tween = null
      return
    }

    this.tween = {
      fromPos: this.basePos.clone(),
      fromTarget: this.baseTarget.clone(),
      toPos: pose.pos,
      toTarget: pose.target,
      t: 0,
      duration: 1.45,
    }
  }

  setAspect(next) {
    const changed = Math.abs(next - this.aspect) > 0.01
    this.aspect = next
    if (changed && !this.tween) {
      const pose = this.poseFor(this.index)
      this.basePos.copy(pose.pos)
      this.baseTarget.copy(pose.target)
    }
  }

  /** lift > 0：画面整体上移，给移动端底部的讲解卡让位 */
  setLift(value) {
    this.lift = value
  }

  update(dt, t) {
    if (this.tween) {
      this.tween.t += dt
      const k = easeInOutCubic(Math.min(1, this.tween.t / this.tween.duration))
      this.basePos.lerpVectors(this.tween.fromPos, this.tween.toPos, k)
      this.baseTarget.lerpVectors(this.tween.fromTarget, this.tween.toTarget, k)
      if (k >= 1) this.tween = null
    }

    // 极缓的呼吸漂移，避免画面“死”
    const driftX = Math.sin(t * 0.22) * 0.045
    const driftY = Math.sin(t * 0.31 + 1.2) * 0.03

    const pivot = this.baseTarget.clone()
    pivot.y -= this.lift

    const offset = this.basePos.clone().sub(pivot)
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.lookYaw)

    const pos = pivot.clone().add(offset)
    pos.x += driftX
    pos.y += driftY + this.lookPitch

    this.camera.position.copy(pos)
    this.camera.lookAt(pivot)
  }

  onPointerDown(e) {
    this.dragging = true
    this.lastPointer = { x: e.clientX, y: e.clientY }
  }

  onPointerMove(e) {
    if (!this.dragging || !this.lastPointer) return
    const dx = e.clientX - this.lastPointer.x
    const dy = e.clientY - this.lastPointer.y
    this.lastPointer = { x: e.clientX, y: e.clientY }
    this.lookYaw = THREE.MathUtils.clamp(this.lookYaw + dx * 0.0016, -0.3, 0.3)
    this.lookPitch = THREE.MathUtils.clamp(this.lookPitch - dy * 0.0016, -0.25, 0.25)
  }

  onPointerUp() {
    this.dragging = false
    this.lastPointer = null
  }
}
