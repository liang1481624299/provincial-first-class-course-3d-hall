import * as THREE from 'three'
import { Avatar } from './Avatar.js'
import { Symbol } from './Symbol.js'
import {
  makeFloorTexture,
  makeWallTexture,
  makePanelTexture,
  makeMedallionTexture,
  makeCeilingTexture,
} from './textures.js'

const ARC_RADIUS = 13.2
const ARC_DEG = 104
const ZONE_RADIUS = 12.55
const ZONE_SPREAD = 92
const PANEL_SIZE = { w: 4.2, h: 2.8, cy: 2.62 }

/**
 * 展厅：弧形展墙 + 五块展板 + 讲解员 + 地台光斑。
 * 这是一个纯「场景对象类」，只依赖传入的 scene / units，不关心相机与 UI。
 */
export class Hall {
  constructor(scene, units) {
    this.scene = scene
    this.units = units
    this.group = new THREE.Group()
    this.group.name = 'Hall'
    scene.add(this.group)

    this.panelMeshes = []
    this.zones = []
    this.avatars = []
    this.panelSize = PANEL_SIZE

    this.#buildShell()
    this.#buildLighting()
    this.#buildZones()

    this.symbol = new Symbol()
    this.group.add(this.symbol.group)
  }

  /* ---------- 建筑外壳 ---------- */

  #buildShell() {
    const arc = THREE.MathUtils.degToRad(ARC_DEG)

    // 地面：PBR（粗糙度贴图 + 微弱金属感，让反光呈哑光石材质地）
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14.6, 72),
      new THREE.MeshStandardMaterial({
        map: makeFloorTexture(),
        color: '#b4ab9c',
        roughness: 0.72,
        metalness: 0.12,
        envMapIntensity: 0.35,
      }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.group.add(floor)

    // 厅心圆盘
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
    this.group.add(medallion)

    // 天花板
    const ceiling = new THREE.Mesh(
      new THREE.CircleGeometry(14.6, 72),
      new THREE.MeshStandardMaterial({ map: makeCeilingTexture(), color: '#333333', roughness: 1 }),
    )
    ceiling.rotation.x = Math.PI / 2
    ceiling.position.y = 6.2
    this.group.add(ceiling)

    // 弧形展墙
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(ARC_RADIUS, ARC_RADIUS, 6.2, 96, 1, true, Math.PI - arc / 2, arc),
      new THREE.MeshStandardMaterial({
        map: makeWallTexture(),
        roughness: 0.94,
        metalness: 0.06,
        side: THREE.BackSide,
      }),
    )
    wall.position.y = 3.1
    this.group.add(wall)

    // 竖向木格栅
    const slatMat = new THREE.MeshStandardMaterial({
      color: '#1e232a',
      roughness: 0.78,
      metalness: 0.22,
      envMapIntensity: 0.6,
    })
    for (let i = 0; i <= 22; i += 1) {
      const theta = Math.PI - arc / 2 + (i / 22) * arc
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 6.1, 0.1), slatMat)
      slat.position.set(Math.sin(theta) * (ARC_RADIUS - 0.16), 3.1, Math.cos(theta) * (ARC_RADIUS - 0.16))
      slat.rotation.y = theta
      this.group.add(slat)
    }

    // 墙脚金线
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(
        ARC_RADIUS - 0.08,
        ARC_RADIUS - 0.08,
        0.05,
        96,
        1,
        true,
        Math.PI - arc / 2,
        arc,
      ),
      new THREE.MeshBasicMaterial({ color: '#8c7320', side: THREE.BackSide, transparent: true, opacity: 0.5 }),
    )
    ring.position.y = 0.06
    this.group.add(ring)

    // 顶部环形吊灯（灯带交给 Bloom 去发光）
    const pendant = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.04, 8, 72),
      new THREE.MeshBasicMaterial({ color: '#ffe9a8', toneMapped: false }),
    )
    pendant.rotation.x = Math.PI / 2
    pendant.position.y = 5.92
    this.group.add(pendant)
  }

  /* ---------- 灯光 ---------- */

  #buildLighting() {
    const scene = this.scene
    scene.add(new THREE.HemisphereLight(0x9db4d4, 0x161a20, 1.05))
    scene.add(new THREE.AmbientLight(0xffffff, 0.42))

    const key = new THREE.DirectionalLight(0xfff2d8, 1.05)
    key.position.set(5, 13, 9)
    scene.add(key)

    const rim = new THREE.DirectionalLight(0x9fb8d8, 0.55)
    rim.position.set(-7, 7, -10)
    scene.add(rim)

    const core = new THREE.PointLight(0xffe6b0, 22, 20, 1.9)
    core.position.set(0, 4.8, 0)
    scene.add(core)
  }

  /* ---------- 五个展区 ---------- */

  #buildZones() {
    const layout = zoneLayout(this.units.length)

    this.units.forEach((unit, i) => {
      const slot = layout[i]
      const zone = new THREE.Group()
      zone.name = `Zone-${unit.id}`
      zone.position.copy(slot.pos)
      zone.rotation.y = slot.rotY
      this.group.add(zone)

      // 展板底板：金属漆面，靠环境贴图出高光
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(PANEL_SIZE.w + 0.26, PANEL_SIZE.h + 0.22, 0.14),
        new THREE.MeshPhysicalMaterial({
          color: '#0b0e12',
          roughness: 0.42,
          metalness: 0.55,
          clearcoat: 0.5,
          clearcoatRoughness: 0.4,
        }),
      )
      frame.position.set(0, PANEL_SIZE.cy, 0.07)
      zone.add(frame)

      // 展板画面：改用无光照材质 —— 画面颜色就是设计稿的颜色，
      // 不会被灯光二次压暗、也不会被 Bloom 糊成一片（之前字发虚的主因）
      const panelTex = makePanelTexture(unit)
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(PANEL_SIZE.w, PANEL_SIZE.h),
        new THREE.MeshBasicMaterial({
          map: panelTex,
          toneMapped: true,
        }),
      )
      panel.position.set(0, PANEL_SIZE.cy, 0.15)
      panel.userData.unitIndex = i
      zone.add(panel)
      this.panelMeshes.push(panel)

      // 展板上方灯带
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.045, 0.05),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(unit.accent).multiplyScalar(1.6),
          toneMapped: false,
        }),
      )
      strip.position.set(0, 4.16, 0.24)
      zone.add(strip)

      // 假体积光锥
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(2.1, 1.15, 24, 1, true),
        new THREE.MeshBasicMaterial({
          color: unit.accent,
          transparent: true,
          opacity: 0.04,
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

      // 讲解员
      const avatar = new Avatar({
        accent: unit.accent,
        jacket: ['#2c3444', '#3a2f2c', '#2f2a3c', '#26383a', '#2b3244'][i % 5],
        seed: i,
      })
      avatar.position.set(2.05, 0, 0.85)
      avatar.rotation.y = 0.16 + (i % 2 === 0 ? 0.06 : -0.06)
      zone.add(avatar)
      this.avatars.push(avatar)

      // 展区补光
      const zoneLight = new THREE.PointLight(new THREE.Color(unit.accent), 14, 8, 1.8)
      zoneLight.position.set(0.6, 4.2, 1.6)
      zone.add(zoneLight)

      // 展台与光球
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.4, 0.9, 16),
        new THREE.MeshStandardMaterial({ color: '#1a2027', roughness: 0.6, metalness: 0.35 }),
      )
      plinth.position.set(-1.72, 0.45, 1.25)
      zone.add(plinth)

      const orb = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.19, 1),
        new THREE.MeshStandardMaterial({
          color: unit.accent,
          roughness: 0.18,
          metalness: 0.7,
          emissive: new THREE.Color(unit.accent).multiplyScalar(0.9),
        }),
      )
      orb.position.set(-1.72, 1.08, 1.25)
      orb.userData.unitIndex = i
      zone.add(orb)

      this.zones.push({
        index: i,
        unit,
        anchor: slot.pos.clone(),
        normal: slot.normal.clone(),
        orb,
      })
    })
  }

  /* ---------- 动画系统 ---------- */

  update(t) {
    this.symbol?.update(t)
    for (const avatar of this.avatars) avatar.update(t)
    for (const zone of this.zones) {
      zone.orb.rotation.y = t * 0.5
      zone.orb.rotation.x = Math.sin(t * 0.4) * 0.2
      zone.orb.position.y = 1.08 + Math.sin(t * 1.2 + zone.index) * 0.03
    }
  }
}

/** 五个展区沿弧线均匀分布，全部正对展厅中心 */
function zoneLayout(count) {
  const zones = []
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1)
    const theta = THREE.MathUtils.degToRad(-ZONE_SPREAD / 2 + t * ZONE_SPREAD)
    zones.push({
      pos: new THREE.Vector3(Math.sin(theta) * ZONE_RADIUS, 0, -Math.cos(theta) * ZONE_RADIUS),
      rotY: -theta,
      normal: new THREE.Vector3(-Math.sin(theta), 0, Math.cos(theta)),
      theta,
    })
  }
  return zones
}
