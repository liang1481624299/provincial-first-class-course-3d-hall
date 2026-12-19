import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

import { UNITS } from '../data/units.js'
import { Hall } from '../scene/Hall.js'
import { CameraRig } from '../scene/CameraRig.js'
import { Atmosphere } from '../scene/atmosphere.js'
import { HallUI } from '../ui/HallUI.js'
import { Narration } from '../ui/Narration.js'
import { Guide } from '../ui/Guide.js'
import { PostFX } from './PostFX.js'
import { FreeLook } from './FreeLook.js'

/**
 * 展厅应用主类。
 * 生命周期：init → createScene → createHall → createPostFX → bindEvents → animate
 * 每帧：场景动画 → 相机（运镜或自由视角）→ 后处理 → 下一帧
 */
export class HallApp {
  constructor() {
    this.clock = new THREE.Clock()
    this.firstFrame = true
    this.pointer = { down: false, moved: 0, x: 0, y: 0, t: 0 }
  }

  start() {
    const params = new URLSearchParams(window.location.search)
    // embed=1：给超星学习通这类内嵌 webview 用的轻量模式
    this.embed = params.get('embed') === '1'
    if (this.embed) document.body.classList.add('is-embed')

    this.init()
    this.createScene()
    this.createHall()
    this.createPostFX()
    this.createUI()
    this.bindEvents()
    this.applyDeepLink()
    this.animate()

    this.guide.autoShow(520)
    setTimeout(() => {
      this.ui.toast('点底部单元或展板开始漫游，F 键可切自由视角', 3400)
    }, 1600)
  }

  /* ---------- 基础设施 ---------- */

  init() {
    this.canvas = document.querySelector('#stage')

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: window.devicePixelRatio < 2,
        powerPreference: 'high-performance',
        alpha: false,
      })
    } catch (err) {
      document.querySelector('#loading').innerHTML =
        '<div class="loading-inner"><p>当前浏览器不支持 WebGL，建议换用 Chrome / Safari 最新版打开。</p></div>'
      throw err
    }

    this.renderer.setPixelRatio(this.embed ? 1 : Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 0.95

    this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 140)
  }

  createScene() {
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#080a0d')
    this.scene.fog = new THREE.FogExp2(0x080a0d, 0.016)

    // PBR 环境反射：室内环境贴图让金属漆面、清漆展板有真实高光
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
    this.scene.environment = this.envRT.texture
    this.scene.environmentIntensity = 0.28
    pmrem.dispose()
  }

  createHall() {
    this.hall = new Hall(this.scene, UNITS)
    this.rig = new CameraRig(this.camera, this.hall)

    this.atmosphere = new Atmosphere({ count: window.innerWidth < 860 ? 520 : 900 })
    this.scene.add(this.atmosphere.group)

    this.freeLook = new FreeLook(this.camera, this.canvas)
  }

  createPostFX() {
    const params = new URLSearchParams(window.location.search)
    this.postFX = new PostFX(this.renderer, this.scene, this.camera)
    // 内嵌窗口性能有限，默认关掉泛光与 FXAA
    this.postFX.setEnabled(!this.embed && params.get('fx') !== '0')
  }

  createUI() {
    this.narration = new Narration({
      onState: (state) => this.ui?.setPlayState(state),
      onMissing: () => {
        if (this.toastLocked) return
        this.toastLocked = true
        this.ui.toast('讲解音频待接入：把 mp3 放到 public/audio/ 目录即可')
        setTimeout(() => {
          this.toastLocked = false
        }, 4000)
      },
    })

    this.ui = new HallUI({
      units: UNITS,
      onSelect: (index) => this.select(index),
      onPlay: (id) => this.narration.toggle(id),
      onToggleFreeLook: () => this.toggleFreeLook(),
    })

    this.guide = new Guide()
  }

  /* ---------- 运镜与交互 ---------- */

  select(index, { immediate = false } = {}) {
    if (this.freeLook.active) {
      this.freeLook.exit()
      this.ui.setFreeLookState(false)
      immediate = true
    }

    this.rig.focus(index, { immediate })
    this.ui.setActive(index)

    if (index >= 0) {
      this.ui.openCard(index)
      this.rig.setLift(window.innerWidth < 860 ? 1.15 : 0)
    } else {
      this.rig.setLift(0)
      this.ui.closeCard()
      this.narration.stop()
    }
  }

  toggleFreeLook() {
    if (this.freeLook.active) {
      this.freeLook.exit()
      this.rig.focus(this.rig.index, { immediate: true })
      this.ui.setFreeLookState(false)
      this.ui.toast('已回到导览视角')
      return
    }

    this.freeLook.enter(this.rig.baseTarget.clone())
    this.ui.setFreeLookState(true)
    this.ui.toast('自由视角：拖动旋转、滚轮缩放，再按 F 回到导览')
  }

  bindEvents() {
    const canvas = this.canvas

    canvas.addEventListener('pointerdown', (e) => {
      if (this.freeLook.active) return
      this.pointer.down = true
      this.pointer.moved = 0
      this.pointer.x = e.clientX
      this.pointer.y = e.clientY
      this.pointer.t = performance.now()
      this.rig.onPointerDown(e)
    })

    canvas.addEventListener('pointermove', (e) => {
      if (!this.pointer.down || this.freeLook.active) return
      this.pointer.moved += Math.abs(e.clientX - this.pointer.x) + Math.abs(e.clientY - this.pointer.y)
      this.pointer.x = e.clientX
      this.pointer.y = e.clientY
      this.rig.onPointerMove(e)
    })

    canvas.addEventListener('pointerup', (e) => {
      if (this.freeLook.active) return
      this.pointer.down = false
      this.rig.onPointerUp()
      const isClick = this.pointer.moved < 10 && performance.now() - this.pointer.t < 600
      if (isClick) this.pick(e)
    })

    canvas.addEventListener('pointercancel', () => {
      this.pointer.down = false
      this.rig.onPointerUp()
    })

    window.addEventListener('resize', () => this.onResize())
    window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 200))
  }

  pick(event) {
    const rect = this.canvas.getBoundingClientRect()
    const ndc = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    )

    this.raycaster ??= new THREE.Raycaster()
    this.raycaster.setFromCamera(ndc, this.camera)

    const hit = this.raycaster.intersectObjects(this.hall.panelMeshes, false)[0]
    const index = hit?.object.userData.unitIndex
    if (typeof index === 'number') this.select(index)
  }

  applyDeepLink() {
    const unit = Number(new URLSearchParams(window.location.search).get('unit'))
    this.onResize()
    this.rig.focus(-1, { immediate: true })
    this.ui.setActive(-1)

    if (Number.isInteger(unit) && unit >= 1 && unit <= UNITS.length) {
      this.select(unit - 1, { immediate: true })
    }
  }

  onResize() {
    const width = window.innerWidth
    const height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(width, height, false)

    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()

    this.rig.setAspect(this.camera.aspect)
    this.postFX?.setSize(width, height)
    this.atmosphere?.onResize(dpr)
  }

  /* ---------- 主循环 ---------- */

  animate() {
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const t = this.clock.elapsedTime

    this.hall.update(t)
    this.atmosphere.update(t)

    if (this.freeLook.active) this.freeLook.update()
    else this.rig.update(dt, t)

    this.postFX.render()

    if (this.firstFrame) {
      this.firstFrame = false
      this.ui.hideLoading()
    }

    requestAnimationFrame(() => this.animate())
  }
}
