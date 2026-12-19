import * as THREE from 'three'
import { createAvatar } from './avatar.js'
import {
  makeFloorTexture,
  makeWallTexture,
  makePanelTexture,
  makeMedallionTexture,
  makeCeilingTexture,
} from './textures.js'

const ARC_RADIUS = 13.2
const ARC_DEG = 104 // 弧形展墙覆盖的角度
const ZONE_RADIUS = 12.55
const ZONE_SPREAD = 92 // 五个展区分布角度
const PANEL_SIZE = { w: 4.2, h: 2.8, cy: 2.62 }

/** 五个展区沿弧线均匀分布，全部正对展厅中心 */
function zoneLayout(count) {
  const zones = []
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1)
    const deg = -ZONE_SPREAD / 2 + t * ZONE_SPREAD
    const theta = THREE.MathUtils.degToRad(deg)
    const pos = new THREE.Vector3(
      Math.sin(theta) * ZONE_RADIUS,
      0,
      -Math.cos(theta) * ZONE_RADIUS,
    )
    const normal = new THREE.Vector3(-Math.sin(theta), 0, Math.cos(theta))
    zones.push({ pos, rotY: -theta, normal, theta })
  }
  return zones
}

export function createHall(scene, units) {
  const group = new THREE.Group()
  scene.add(group)

  const wallTex = makeWallTexture()
  const floorTex = makeFloorTexture()

  // 地面（圆形）
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(14.6, 72),
    new THREE.MeshStandardMaterial({ map: floorTex, color: '#b4ab9c', roughness: 0.7, metalness: 0.08 }),
  )
  floor.rotation.x = -Math.PI / 2
  group.add(floor)

  // 中央地面圆盘
  const medallion = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 64),
    new THREE.MeshBasicMaterial({
      map: makeMedallionTexture(),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  )
  medallion.rotation.x = -Math.PI / 2
  medallion.position.y = 0.02
  group.add(medallion)

  // 天花板
  const ceiling = new THREE.Mesh(
    new THREE.CircleGeometry(14.6, 72),
    new THREE.MeshStandardMaterial({ map: makeCeilingTexture(), color: '#333333', roughness: 1 }),
  )
  ceiling.rotation.x = Math.PI / 2
  ceiling.position.y = 6.2
  group.add(ceiling)

  // 弧形展墙
  const arc = THREE.MathUtils.degToRad(ARC_DEG)
  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(ARC_RADIUS, ARC_RADIUS, 6.2, 96, 1, true, Math.PI - arc / 2, arc),
    new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.96, side: THREE.BackSide }),
  )
  wall.position.y = 3.1
  group.add(wall)

  // 墙体竖向木格栅，撑出纵深
  const slatMat = new THREE.MeshStandardMaterial({ color: '#1e232a', roughness: 0.8, metalness: 0.15 })
  for (let i = 0; i <= 22; i += 1) {
    const theta = Math.PI - arc / 2 + (i / 22) * arc
    const x = Math.sin(theta) * (ARC_RADIUS - 0.16)
    const z = Math.cos(theta) * (ARC_RADIUS - 0.16)
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 6.1, 0.1), slatMat)
    slat.position.set(x, 3.1, z)
    slat.rotation.y = theta
    group.add(slat)
  }

  // 墙脚环线（低调的金线）
  const ring = new THREE.Mesh(
    new THREE.CylinderGeometry(ARC_RADIUS - 0.08, ARC_RADIUS - 0.08, 0.05, 96, 1, true, Math.PI - arc / 2, arc),
    new THREE.MeshBasicMaterial({ color: '#8c7320', side: THREE.BackSide, transparent: true, opacity: 0.5 }),
  )
  ring.position.y = 0.06
  group.add(ring)

  // 灯光：整体暗厅，但保证地面与墙体可读
  scene.add(new THREE.HemisphereLight(0x9db4d4, 0x161a20, 1.1))
  scene.add(new THREE.AmbientLight(0xffffff, 0.5))

  const key = new THREE.DirectionalLight(0xfff2d8, 1.05)
  key.position.set(5, 13, 9)
  scene.add(key)

  const rim = new THREE.DirectionalLight(0x9fb8d8, 0.55)
  rim.position.set(-7, 7, -10)
  scene.add(rim)

  // 厅心一盏低强度顶光，给地面一圈暖光
  const centerLight = new THREE.PointLight(0xffe6b0, 22, 20, 1.9)
  centerLight.position.set(0, 4.8, 0)
  scene.add(centerLight)

  // 顶部环形吊灯
  const pendant = new THREE.Mesh(
    new THREE.TorusGeometry(2.55, 0.04, 8, 72),
    new THREE.MeshBasicMaterial({ color: '#e6cd7a' }),
  )
  pendant.rotation.x = Math.PI / 2
  pendant.position.y = 5.92
  group.add(pendant)

  // 展区
  const panelMeshes = []
  const zones = []
  const avatars = []
  const layout = zoneLayout(units.length)

  units.forEach((unit, i) => {
    const slot = layout[i]
    const zone = new THREE.Group()
    zone.position.copy(slot.pos)
    zone.rotation.y = slot.rotY
    group.add(zone)

    // 展板底板
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(PANEL_SIZE.w + 0.26, PANEL_SIZE.h + 0.22, 0.14),
      new THREE.MeshStandardMaterial({ color: '#0b0e12', roughness: 0.5, metalness: 0.4 }),
    )
    frame.position.set(0, PANEL_SIZE.cy, 0.07)
    zone.add(frame)

    // 展板画面
    const panelTex = makePanelTexture(unit)
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(PANEL_SIZE.w, PANEL_SIZE.h),
      new THREE.MeshStandardMaterial({
        map: panelTex,
        emissive: 0xffffff,
        emissiveMap: panelTex,
        emissiveIntensity: 0.55,
        roughness: 0.62,
        metalness: 0.04,
      }),
    )
    panel.position.set(0, PANEL_SIZE.cy, 0.15)
    panel.userData.unitIndex = i
    zone.add(panel)
    panelMeshes.push(panel)

    // 展板上方灯带
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.045, 0.05),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(unit.accent).multiplyScalar(1.6) }),
    )
    strip.position.set(0, 4.16, 0.24)
    zone.add(strip)

    // 假体积光
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(2.1, 1.15, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: unit.accent,
        transparent: true,
        opacity: 0.045,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    cone.position.set(0, 4.8, 0.26)
    zone.add(cone)

    // 地面光斑
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(1.55, 32),
      new THREE.MeshBasicMaterial({
        color: unit.accent,
        transparent: true,
        opacity: 0.1,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    pool.rotation.x = -Math.PI / 2
    pool.position.set(0, 0.03, 1.9)
    zone.add(pool)

    // 虚拟讲解员
    const avatar = createAvatar({
      accent: unit.accent,
      jacket: ['#2c3444', '#3a2f2c', '#2f2a3c', '#26383a', '#2b3244'][i % 5],
      seed: i,
    })
    avatar.position.set(2.05, 0, 0.85)
    avatar.rotation.y = 0.16 + (i % 2 === 0 ? 0.06 : -0.06)
    zone.add(avatar)
    avatars.push(avatar)

    // 展区补光，让讲解员从暗厅里浮出来
    const zoneLight = new THREE.PointLight(new THREE.Color(unit.accent), 14, 8, 1.8)
    zoneLight.position.set(0.6, 4.2, 1.6)
    zone.add(zoneLight)

    // 展台小摆件
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.4, 0.9, 16),
      new THREE.MeshStandardMaterial({ color: '#1a2027', roughness: 0.65, metalness: 0.25 }),
    )
    plinth.position.set(-1.72, 0.45, 1.25)
    zone.add(plinth)

    const orb = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.19, 1),
      new THREE.MeshStandardMaterial({
        color: unit.accent,
        roughness: 0.22,
        metalness: 0.6,
        emissive: new THREE.Color(unit.accent).multiplyScalar(0.4),
      }),
    )
    orb.position.set(-1.72, 1.08, 1.25)
    orb.userData.unitIndex = i
    zone.add(orb)

    zones.push({
      index: i,
      unit,
      anchor: slot.pos.clone(),
      normal: slot.normal.clone(),
      orb,
    })
  })

  function update(t) {
    for (const avatar of avatars) avatar.userData.update(t)
    for (const zone of zones) {
      zone.orb.rotation.y = t * 0.5
      zone.orb.position.y = 1.08 + Math.sin(t * 1.2 + zone.index) * 0.03
    }
  }

  return {
    group,
    panelMeshes,
    zones,
    avatars,
    update,
    panelSize: PANEL_SIZE,
  }
}
