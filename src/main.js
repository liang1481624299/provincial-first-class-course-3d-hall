import * as THREE from 'three'
import './styles.css'
import { UNITS } from './data/units.js'
import { createHall } from './scene/hall.js'
import { createCameraRig } from './scene/cameraRig.js'
import { createUI } from './ui/ui.js'
import { createAudio } from './ui/audio.js'

const canvas = document.querySelector('#stage')

function fail(message) {
  const el = document.querySelector('#loading')
  el.innerHTML = `<div class="loading-inner"><p>${message}</p></div>`
}

let renderer
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: window.devicePixelRatio < 2,
    powerPreference: 'high-performance',
    alpha: false,
  })
} catch (err) {
  fail('当前浏览器不支持 WebGL，建议换用 Chrome / Safari 最新版打开。')
  throw err
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 0.95

const scene = new THREE.Scene()
scene.background = new THREE.Color('#080a0d')
scene.fog = new THREE.FogExp2(0x080a0d, 0.016)

const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 140)

const hall = createHall(scene, UNITS)
const rig = createCameraRig(camera, hall)

let toastLocked = false

const ui = createUI({
  units: UNITS,
  onSelect: (index) => select(index),
  onPlay: (id) => audio.toggle(id),
})

const audio = createAudio({
  onState: (state) => ui.setPlayState(state),
  onMissing: () => {
    if (toastLocked) return
    toastLocked = true
    ui.toast('讲解音频待接入：把 mp3 放到 public/audio/ 目录即可')
    setTimeout(() => {
      toastLocked = false
    }, 4000)
  },
})

function select(index, { immediate = false } = {}) {
  rig.focus(index, { immediate })
  ui.setActive(index)
  if (index >= 0) {
    ui.openCard(index)
    rig.setLift(window.innerWidth < 860 ? 1.15 : 0)
  } else {
    rig.setLift(0)
    ui.closeCard()
    audio.stop()
  }
}

// 交互：拖动环视 + 点击展板
const pointer = { down: false, moved: 0, x: 0, y: 0, t: 0 }

canvas.addEventListener('pointerdown', (e) => {
  pointer.down = true
  pointer.moved = 0
  pointer.x = e.clientX
  pointer.y = e.clientY
  pointer.t = performance.now()
  rig.onPointerDown(e)
})

canvas.addEventListener('pointermove', (e) => {
  if (!pointer.down) return
  pointer.moved += Math.abs(e.clientX - pointer.x) + Math.abs(e.clientY - pointer.y)
  pointer.x = e.clientX
  pointer.y = e.clientY
  rig.onPointerMove(e)
})

canvas.addEventListener('pointerup', (e) => {
  pointer.down = false
  rig.onPointerUp()
  const isClick = pointer.moved < 10 && performance.now() - pointer.t < 600
  if (!isClick) return
  pick(e)
})

canvas.addEventListener('pointercancel', () => {
  pointer.down = false
  rig.onPointerUp()
})

const raycaster = new THREE.Raycaster()
const ndc = new THREE.Vector2()

function pick(e) {
  const rect = canvas.getBoundingClientRect()
  ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
  ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
  raycaster.setFromCamera(ndc, camera)
  const hits = raycaster.intersectObjects(hall.panelMeshes, false)
  if (hits.length) {
    const index = hits[0].object.userData.unitIndex
    if (typeof index === 'number') select(index)
  }
}

function resize() {
  const width = window.innerWidth
  const height = window.innerHeight
  renderer.setSize(width, height, false)
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  rig.setAspect(camera.aspect)
}

window.addEventListener('resize', resize)
window.addEventListener('orientationchange', () => setTimeout(resize, 200))

resize()
rig.focus(-1, { immediate: true })
ui.setActive(-1)

// 深链：?unit=1..5 直接进入某个单元，方便老师/评审按单元发链接
const params = new URLSearchParams(window.location.search)
const deepUnit = Number(params.get('unit'))
if (Number.isInteger(deepUnit) && deepUnit >= 1 && deepUnit <= UNITS.length) {
  rig.focus(deepUnit - 1, { immediate: true })
  ui.setActive(deepUnit - 1)
  ui.openCard(deepUnit - 1)
  rig.setLift(window.innerWidth < 860 ? 1.15 : 0)
}

const clock = new THREE.Clock()
let firstFrame = true

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05)
  const t = clock.elapsedTime
  hall.update(t)
  rig.update(dt, t)
  renderer.render(scene, camera)

  if (firstFrame) {
    firstFrame = false
    ui.hideLoading()
  }
  requestAnimationFrame(animate)
}

animate()

// 首次进入提示
setTimeout(() => {
  ui.toast('点击底部单元，或直接点展板开始漫游', 3200)
}, 1400)
