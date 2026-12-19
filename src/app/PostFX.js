import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js'

/**
 * 后处理链：RenderPass → UnrealBloomPass → FXAAPass → OutputPass
 * - Bloom 只吃“亮过阈值”的像素：展板灯带、光球、吊灯会自然发晕
 * - FXAA 补掉 composer 丢掉的多重采样锯齿
 * - OutputPass 负责 ACES 色调映射与 sRGB 输出
 *
 * 低端设备或用户关掉特效时，enabled=false 直接走 renderer.render 原路渲染。
 */
export class PostFX {
  constructor(renderer, scene, camera) {
    this.renderer = renderer
    this.scene = scene
    this.camera = camera
    this.enabled = true
    this.available = false

    try {
      const size = renderer.getDrawingBufferSize(new THREE.Vector2())

      this.composer = new EffectComposer(renderer)
      this.composer.addPass(new RenderPass(scene, camera))

      this.bloom = new UnrealBloomPass(size, 0.62, 0.72, 0.78)
      this.composer.addPass(this.bloom)

      this.fxaa = new ShaderPass(FXAAShader)
      this.composer.addPass(this.fxaa)

      this.composer.addPass(new OutputPass())

      this.setSize(window.innerWidth, window.innerHeight)
      this.available = true
    } catch (err) {
      console.warn('[PostFX] 后处理不可用，回落到直接渲染', err)
      this.available = false
    }
  }

  setSize(width, height) {
    if (!this.available) return
    this.composer.setSize(width, height)

    const dpr = this.renderer.getPixelRatio()
    if (this.fxaa) {
      this.fxaa.material.uniforms.resolution.value.set(
        1 / (width * dpr),
        1 / (height * dpr),
      )
    }
  }

  setEnabled(value) {
    this.enabled = Boolean(value) && this.available
  }

  render() {
    if (this.enabled && this.available) {
      this.composer.render()
      return
    }
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    if (!this.available) return
    this.composer.passes.forEach((pass) => pass.dispose?.())
    this.composer.dispose?.()
  }
}
