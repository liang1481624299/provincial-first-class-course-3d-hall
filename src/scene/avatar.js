import * as THREE from 'three'

/**
 * 低多边形虚拟讲解员：全部用基本几何体拼，不依赖任何外部模型文件，
 * 首屏零下载。后续要换成 ReadyPlayerMe / Mixamo 的 glTF 角色，
 * 只要保持同样的 group 接口即可。
 */
export function createAvatar({ accent = '#c9a227', jacket = '#2c3444', seed = 0 } = {}) {
  const group = new THREE.Group()

  const skin = new THREE.MeshStandardMaterial({ color: '#e8c9a8', roughness: 0.85 })
  const cloth = new THREE.MeshStandardMaterial({ color: jacket, roughness: 0.85, emissive: new THREE.Color(jacket).multiplyScalar(0.25) })
  const pants = new THREE.MeshStandardMaterial({ color: '#1c2129', roughness: 0.95 })
  const hair = new THREE.MeshStandardMaterial({ color: '#14141a', roughness: 0.6 })
  const accentMat = new THREE.MeshStandardMaterial({
    color: accent,
    roughness: 0.5,
    metalness: 0.15,
    emissive: new THREE.Color(accent).multiplyScalar(0.18),
  })

  // 腿
  const legGeo = new THREE.CylinderGeometry(0.082, 0.072, 0.78, 12)
  for (const x of [-0.105, 0.105]) {
    const leg = new THREE.Mesh(legGeo, pants)
    leg.position.set(x, 0.39, 0)
    group.add(leg)

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.26), new THREE.MeshStandardMaterial({ color: '#0f1216', roughness: 0.9 }))
    shoe.position.set(x, 0.035, 0.04)
    group.add(shoe)
  }

  // 上身
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.255, 0.62, 18), cloth)
  torso.position.y = 1.09
  group.add(torso)

  // 衣领 / 盘扣点缀
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 8, 20), accentMat)
  collar.rotation.x = Math.PI / 2
  collar.position.y = 1.4
  group.add(collar)

  // 手臂
  const armGeo = new THREE.CapsuleGeometry(0.062, 0.4, 6, 12)
  const arms = []
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(armGeo, cloth)
    arm.position.set(side * 0.27, 1.18, 0)
    arm.rotation.z = side * 0.12
    group.add(arm)
    arms.push({ mesh: arm, side })

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), skin)
    hand.position.set(side * 0.305, 0.94, 0)
    group.add(hand)
  }

  // 脖子 / 头
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.09, 10), skin)
  neck.position.y = 1.44
  group.add(neck)

  const headGroup = new THREE.Group()
  headGroup.position.y = 1.56
  group.add(headGroup)

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.132, 20, 16), skin)
  headGroup.add(head)

  // 头发：略大的半球扣在头顶
  const hairMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.142, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.44),
    hair,
  )
  hairMesh.position.y = 0.012
  hairMesh.scale.set(1.02, 1.04, 1.02)
  headGroup.add(hairMesh)

  // 后脑发髻，弱化“光头”观感
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), hair)
  bun.position.set(0, 0.035, -0.1)
  headGroup.add(bun)

  // 软阴影
  const shadowTex = makeShadowTexture()
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 1.15),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.012
  group.add(shadow)

  const phase = seed * 1.7
  const baseY = group.position.y

  function update(t) {
    const s = Math.sin(t * 1.5 + phase)
    const s2 = Math.sin(t * 0.62 + phase)
    group.position.y = baseY + s * 0.008
    group.rotation.y = Math.sin(t * 0.28 + phase) * 0.06
    headGroup.rotation.y = Math.sin(t * 0.45 + phase * 1.3) * 0.16
    headGroup.rotation.x = Math.sin(t * 0.33 + phase) * 0.05
    for (const { mesh, side } of arms) {
      mesh.rotation.z = side * 0.12 + Math.sin(t * 0.9 + phase + side) * 0.035
      mesh.rotation.x = Math.sin(t * 0.7 + phase) * 0.05
    }
    group.updateMatrixWorld()
  }

  group.userData.baseY = baseY
  group.userData.update = update
  group.userData.isAvatar = true
  group.traverse((o) => {
    if (o.isMesh) o.castShadow = false
  })

  return group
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
