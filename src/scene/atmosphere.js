import * as THREE from 'three'

/**
 * 大气层：浮尘粒子 + 环幕极光。
 * 两样都用 ShaderMaterial 手写 GLSL —— 这是 Bloom 之外最能出“场馆空气感”的部分，
 * 也是整站唯一需要写 shader 的地方，逻辑集中在 update(t) 的 uniform 上。
 */

const DUST_VERT = /* glsl */ `
  attribute float aSeed;
  attribute float aScale;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float s = aSeed * 6.2831;

    // 缓慢漂浮 + 绕厅心的极慢公转
    p.x += sin(uTime * 0.22 + s) * 0.55;
    p.y += sin(uTime * 0.31 + s * 1.7) * 0.42 + mod(aSeed * 3.0, 1.0) * 0.2;
    p.z += cos(uTime * 0.19 + s * 1.3) * 0.55;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // 越远越小，且随时间闪烁
    float twinkle = 0.45 + 0.55 * sin(uTime * 1.6 + s * 4.0);
    vAlpha = twinkle * clamp(1.0 - length(mv.xyz) / 26.0, 0.0, 1.0);
    gl_PointSize = clamp(aScale * uPixelRatio * (16.0 / -mv.z), 1.0, 18.0);
  }
`

const DUST_FRAG = /* glsl */ `
  varying float vAlpha;

  void main() {
    // 圆形柔边点精灵
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, r);
    gl_FragColor = vec4(vec3(1.0, 0.94, 0.78) * glow, vAlpha * glow * 0.6);
  }
`

const AURORA_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const AURORA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // 竖向流动的噪声带，模拟缓慢落下的光幕
    float n = noise(vec2(vUv.x * 6.0, vUv.y * 1.6 - uTime * 0.05));
    float n2 = noise(vec2(vUv.x * 14.0 + uTime * 0.02, vUv.y * 3.0 - uTime * 0.08));
    float band = smoothstep(0.35, 0.95, n * 0.65 + n2 * 0.45);

    // 上下两端淡出
    float fade = smoothstep(0.0, 0.45, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));

    vec3 col = mix(uColorA, uColorB, vUv.y);
    gl_FragColor = vec4(col, band * fade * 0.18);
  }
`

export class Atmosphere {
  constructor({ count = 900 } = {}) {
    this.uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    }

    this.dust = this.#createDust(count)
    this.aurora = this.#createAurora()

    this.group = new THREE.Group()
    this.group.name = 'Atmosphere'
    this.group.add(this.aurora, this.dust)
  }

  #createDust(count) {
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      const r = 2.2 + Math.random() * 10.4
      const a = Math.random() * Math.PI * 2
      positions[i * 3] = Math.cos(a) * r
      positions[i * 3 + 1] = 0.4 + Math.random() * 5.4
      positions[i * 3 + 2] = Math.sin(a) * r
      seeds[i] = Math.random()
      scales[i] = 0.6 + Math.random() * 1.6
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))

    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

    const points = new THREE.Points(geo, mat)
    points.frustumCulled = false
    return points
  }

  #createAurora() {
    const geo = new THREE.CylinderGeometry(12.9, 12.9, 5.6, 72, 1, true, Math.PI * 0.45, Math.PI * 1.1)

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: this.uniforms.uTime,
        uColorA: { value: new THREE.Color('#2a4a7a') },
        uColorB: { value: new THREE.Color('#c9a227') },
      },
      vertexShader: AURORA_VERT,
      fragmentShader: AURORA_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    })

    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.y = 2.9
    return mesh
  }

  update(t) {
    this.uniforms.uTime.value = t
  }

  onResize(pixelRatio) {
    this.uniforms.uPixelRatio.value = Math.min(pixelRatio, 2)
  }
}
