import * as THREE from 'three'

const V_FOV = 55
const PANEL_W = 4.2
const PANEL_H = 2.8
const PANEL_CY = 2.62
const OVERVIEW = { pos: [0, 5.25, 10.8], target: [0, 2.2, -4.4] }

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function createCameraRig(camera, hall) {
  const state = {
    index: -1,
    tween: null,
    lookYaw: 0,
    lookPitch: 0,
    dragging: false,
    lastPointer: null,
    idleTimer: 0,
    lift: 0,
  }

  const basePos = new THREE.Vector3(0, 6.4, 12.5)
  const baseTarget = new THREE.Vector3(0, 2.1, -2.5)
  camera.position.copy(basePos)
  camera.lookAt(baseTarget)

  let aspect = 1

  function fitDistance() {
    const vFov = THREE.MathUtils.degToRad(V_FOV)
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect)
    const distH = PANEL_W / 2 / Math.tan(hFov / 2)
    const distV = PANEL_H / 2 / Math.tan(vFov / 2)
    return THREE.MathUtils.clamp(Math.max(distH, distV) * 1.35, 6.6, 10)
  }

  function poseFor(index) {
    if (index < 0) {
      return {
        pos: new THREE.Vector3(
          OVERVIEW.pos[0],
          aspect < 1 ? 5.75 : OVERVIEW.pos[1],
          aspect < 1 ? 12.9 : OVERVIEW.pos[2],
        ),
        target: new THREE.Vector3(OVERVIEW.target[0], OVERVIEW.target[1], OVERVIEW.target[2]),
      }
    }
    const zone = hall.zones[index]
    const dist = fitDistance()
    const pos = zone.anchor
      .clone()
      .add(zone.normal.clone().multiplyScalar(dist))
      .add(new THREE.Vector3(0, 2.45, 0))
    const target = zone.anchor
      .clone()
      .add(zone.normal.clone().multiplyScalar(0.22))
      .add(new THREE.Vector3(0, PANEL_CY - 0.08, 0))
    return { pos, target }
  }

  function focus(index, { immediate = false } = {}) {
    const pose = poseFor(index)
    state.index = index
    state.lookYaw = 0
    state.lookPitch = 0

    if (immediate) {
      basePos.copy(pose.pos)
      baseTarget.copy(pose.target)
      state.tween = null
      return
    }
    state.tween = {
      fromPos: basePos.clone(),
      fromTarget: baseTarget.clone(),
      toPos: pose.pos,
      toTarget: pose.target,
      t: 0,
      duration: 1.45,
    }
  }

  function setAspect(next) {
    const changed = Math.abs(next - aspect) > 0.01
    aspect = next
    if (changed && !state.tween) {
      const pose = poseFor(state.index)
      basePos.copy(pose.pos)
      baseTarget.copy(pose.target)
    }
  }

  function rotateY(v, angle) {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    return new THREE.Vector3(v.x * cos + v.z * sin, v.y, -v.x * sin + v.z * cos)
  }

  function update(dt, t) {
    if (state.tween) {
      state.tween.t += dt
      const k = easeInOutCubic(Math.min(1, state.tween.t / state.tween.duration))
      basePos.lerpVectors(state.tween.fromPos, state.tween.toPos, k)
      baseTarget.lerpVectors(state.tween.fromTarget, state.tween.toTarget, k)
      if (k >= 1) state.tween = null
    }

    // 呼吸感：极轻微的漂移，避免画面“死”
    const driftX = Math.sin(t * 0.22) * 0.045
    const driftY = Math.sin(t * 0.31 + 1.2) * 0.03

    // 拖动环视：围绕注视点微转
    const pivot = baseTarget.clone()
    pivot.y -= state.lift
    const offset = basePos.clone().sub(pivot)
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), state.lookYaw)
    const pos = pivot.clone().add(offset)
    pos.x += driftX
    pos.y += driftY + state.lookPitch
    camera.position.copy(pos)
    camera.lookAt(pivot)
  }

  // 拖动环视：只允许小幅，松手自动回中
  function onPointerDown(e) {
    state.dragging = true
    state.lastPointer = { x: e.clientX, y: e.clientY }
    state.idleTimer = 0
  }
  function onPointerMove(e) {
    if (!state.dragging || !state.lastPointer) return
    const dx = e.clientX - state.lastPointer.x
    const dy = e.clientY - state.lastPointer.y
    state.lastPointer = { x: e.clientX, y: e.clientY }
    state.lookYaw = THREE.MathUtils.clamp(state.lookYaw + dx * 0.0016, -0.3, 0.3)
    state.lookPitch = THREE.MathUtils.clamp(state.lookPitch - dy * 0.0016, -0.25, 0.25)
    state.idleTimer = 0
  }
  function onPointerUp() {
    state.dragging = false
    state.lastPointer = null
  }

  // lift > 0：把画面内容整体上移（移动端打开讲解卡时让展板让出下半屏）
  function setLift(value) {
    state.lift = value
  }

  return {
    focus,
    setAspect,
    setLift,
    update,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    get index() {
      return state.index
    },
  }
}
