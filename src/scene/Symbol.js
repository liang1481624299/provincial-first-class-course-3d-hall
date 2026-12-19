import * as THREE from 'three'

/**
 * 展厅中央的象征物：一张悬浮的“古琴轮廓”。
 * 参考示例代码里那颗缓慢呼吸的 torus —— 只做轮廓，不加自发光，
 * 免得抢了展板文字的注意力；字符串用细长盒体排出来，成本几乎为零。
 */
export class Symbol {
  constructor() {
    this.group = new THREE.Group()
    this.group.name = 'Symbol'

    const bronze = new THREE.MeshStandardMaterial({
      color: 0x6f5c45,
      metalness: 0.35,
      roughness: 0.72,
      envMapIntensity: 0.6,
    })

    // 外圈：环形“琴徽”，立起来正对观众
    this.group.add(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.02, 12, 120), bronze))

    // 七根弦：在圆环平面内横向排开
    for (let i = 0; i < 7; i += 1) {
      const y = -0.37 + (i / 6) * 0.74
      const string = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.006, 0.012), bronze)
      string.position.set(0, y, 0.03)
      this.group.add(string)
    }

    // 徽位十三点：沿中线排开
    for (let i = 0; i < 13; i += 1) {
      const t = i / 12
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), bronze)
      dot.position.set(-0.32 + t * 0.64, 0, 0.03)
      this.group.add(dot)
    }

    // 吊在灯环中间，像一枚悬着的徽章
    this.group.position.set(0, 5.66, 0)
  }

  update(t) {
    // 极慢自转 + 呼吸缩放，节奏取示例里的 symbol
    this.group.rotation.z = t * 0.12
    const k = 1 + Math.sin(t * 0.9) * 0.025
    this.group.scale.set(k, k, k)
  }
}
