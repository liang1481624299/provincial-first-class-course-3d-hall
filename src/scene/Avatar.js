import * as THREE from 'three'

/**
 * 虚拟讲解员（低多边形）。
 * 用法：const a = new Avatar({ accent, jacket, seed }); zone.add(a); 每帧调用 a.update(t)
 *
 * 全部用基本几何体拼装，零外部模型文件；
 * 之后要换成 ReadyPlayerMe / Mixamo 的 glTF 角色，只要保持「Group + update(t)」接口即可。
 */
export class Avatar extends THREE.Group {
  constructor({ accent = '#c9a227', jacket = '#2c3444', seed = 0 } = {}) {
    super()

    this.seed = seed
    this.phase = seed * 1.7
    this.baseY = this.position.y

    this.#buildMaterials(accent, jacket)
    this.#buildLegs()
    this.#buildTorso()
    this.#buildArms()
    this.#buildHead()
    this.#buildContactShadow()

    this.traverse((o) => {
      if (o.isMesh) o.castShadow = false
    })
  }

  #buildMaterials(accent, jacket) {
    this.materials = {
      skin: new THREE.MeshStandardMaterial({ color: '#e8c9a8', roughness: 0.85 }),
      cloth: new THREE.MeshStandardMaterial({
        color: jacket,
        roughness: 0.85,
        emissive: new THREE.Color(jacket).multiplyScalar(0.25),
      }),
      pants: new THREE.MeshStandardMaterial({ color: '#1c2129', roughness: 0.95 }),
      hair: new THREE.MeshStandardMaterial({ color: '#14141a', roughness: 0.6 }),
      accent: new THREE.MeshStandardMaterial({
        color: accent,
        roughness: 0.5,
        metalness: 0.15,
        emissive: new THREE.Color(accent).multiplyScalar(0.18),
      }),
    }
  }

  #buildLegs() {
    const { pants } = this.materials
    const legGeo = new THREE.CylinderGeometry(0.082, 0.072, 0.78, 12)
    const shoeMat = new THREE.MeshStandardMaterial({ color: '#0f1216', roughness: 0.9 })

    for (const x of [-0.105, 0.105]) {
      const leg = new THREE.Mesh(legGeo, pants)
      leg.position.set(x, 0.39, 0)
      this.add(leg)

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.26), shoeMat)
      shoe.position.set(x, 0.035, 0.04)
      this.add(shoe)
    }
  }

  #buildTorso() {
    const { cloth, accent } = this.materials

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.255, 0.62, 18), cloth)
    torso.position.y = 1.09
    this.add(torso)

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 8, 20), accent)
    collar.rotation.x = Math.PI / 2
    collar.position.y = 1.4
    this.add(collar)
  }

  #buildArms() {
    const { cloth, skin } = this.materials
    const armGeo = new THREE.CapsuleGeometry(0.062, 0.4, 6, 12)
    this.arms = []

    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(armGeo, cloth)
      arm.position.set(side * 0.27, 1.18, 0)
      arm.rotation.z = side * 0.12
      this.add(arm)
      this.arms.push({ mesh: arm, side })

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), skin)
      hand.position.set(side * 0.305, 0.94, 0)
      this.add(hand)
    }
  }

  #buildHead() {
    const { skin, hair } = this.materials

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.09, 10), skin)
    neck.position.y = 1.44
    this.add(neck)

    this.head = new THREE.Group()
    this.head.position.y = 1.56
    this.add(this.head)

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.132, 20, 16), skin)
    this.head.add(skull)

    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.142, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.44),
      hair,
    )
    hairCap.position.y = 0.012
    hairCap.scale.set(1.02, 1.04, 1.02)
    this.head.add(hairCap)

    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), hair)
    bun.position.set(0, 0.035, -0.1)
    this.head.add(bun)
  }

  #buildContactShadow() {
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 1.15),
      new THREE.MeshBasicMaterial({
        map: makeShadowTexture(),
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      }),
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.012
    this.add(shadow)
  }

  /** 轻呼吸 + 转头 + 手臂微摆，t 为秒 */
  update(t) {
    const { phase } = this
    this.position.y = this.baseY + Math.sin(t * 1.5 + phase) * 0.008
    this.rotation.y = Math.sin(t * 0.28 + phase) * 0.06
    this.head.rotation.y = Math.sin(t * 0.45 + phase * 1.3) * 0.16
    this.head.rotation.x = Math.sin(t * 0.33 + phase) * 0.05

    for (const { mesh, side } of this.arms) {
      mesh.rotation.z = side * 0.12 + Math.sin(t * 0.9 + phase + side) * 0.035
      mesh.rotation.x = Math.sin(t * 0.7 + phase) * 0.05
    }
  }
}

function makeShadowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62)
  g.addColorStop(0, 'rgba(0,0,0,0.55)')
  g.addColorStop(0.55, 'rgba(0,0,0,0.22)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
