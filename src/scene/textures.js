import * as THREE from 'three'

const SERIF = '"Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",serif'

function make2d(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return { canvas, ctx: canvas.getContext('2d') }
}

function toTexture(canvas, { repeat = null, anisotropy = 4 } = {}) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = anisotropy
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(repeat[0], repeat[1])
  }
  texture.needsUpdate = true
  return texture
}

function seededNoise(ctx, w, h, alpha = 0.05, count = 6000) {
  for (let i = 0; i < count; i += 1) {
    const x = Math.random() * w
    const y = Math.random() * h
    const a = Math.random() * alpha
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`
    ctx.fillRect(x, y, 1, 1)
  }
}

function wrapText(ctx, text, maxWidth) {
  const lines = []
  let line = ''
  for (const char of text) {
    const next = line + char
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line)
      line = char
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

/** 木地板：横向长条 + 木纹 */
export function makeFloorTexture() {
  const { canvas, ctx } = make2d(1024, 1024)
  const plankH = 128
  for (let row = 0; row < 1024 / plankH; row += 1) {
    const base = 30 + Math.random() * 12
    ctx.fillStyle = `rgb(${base + 14},${base + 6},${base - 4})`
    ctx.fillRect(0, row * plankH, 1024, plankH)

    // 木纹
    for (let i = 0; i < 26; i += 1) {
      const y = row * plankH + Math.random() * plankH
      ctx.strokeStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.07})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, y)
      for (let x = 0; x <= 1024; x += 64) {
        ctx.lineTo(x, y + Math.sin(x * 0.01 + i) * 2.4)
      }
      ctx.stroke()
    }
    // 拼缝
    ctx.fillStyle = 'rgba(0,0,0,0.55)'
    ctx.fillRect(0, row * plankH, 1024, 2)
    const offset = (row % 2) * 340
    ctx.fillRect(offset, row * plankH, 2, plankH)
    ctx.fillRect((offset + 512) % 1024, row * plankH, 2, plankH)
  }
  seededNoise(ctx, 1024, 1024, 0.05, 9000)
  return toTexture(canvas, { repeat: [7, 7] })
}

/** 墙面：深灰抹面 + 细颗粒 */
export function makeWallTexture() {
  const { canvas, ctx } = make2d(512, 512)
  const grad = ctx.createLinearGradient(0, 0, 0, 512)
  grad.addColorStop(0, '#1b1e23')
  grad.addColorStop(0.55, '#15181c')
  grad.addColorStop(1, '#101317')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 512)
  seededNoise(ctx, 512, 512, 0.07, 7000)
  return toTexture(canvas, { repeat: [4, 2] })
}

/**
 * 展板纹理：深底 + 细金边 + 竖排标题 + 要点。
 * 为了让近看能读，这里做了三件事：
 *   1) 画布放大到 1536×1020，同样尺寸下文字有效像素翻倍；
 *   2) 去掉大面积水墨晕染，只留极淡的色晕，避免吃掉文字对比；
 *   3) 正文提到 38px、行高 58，颜色接近纯白（原来 24px / 0.86 透明度，远看就是一坨灰）。
 */
export function makePanelTexture(unit) {
  const W = 1536
  const H = 1020
  // 实际画布按 4/3 放大绘制，再整体缩放回逻辑坐标 —— 近距离也够锐
  const S = 4 / 3
  const { canvas, ctx } = make2d(Math.round(W * S), Math.round(H * S))
  ctx.scale(S, S)

  // 底色：干净的深蓝黑，保证白字对比
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#12161d')
  bg.addColorStop(0.55, '#0e1218')
  bg.addColorStop(1, '#0a0d11')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // 只留两团极淡的色晕，当作展区色识别
  for (const [cx, cy, r] of [[0.18, 0.2, 420], [0.85, 0.9, 380]]) {
    const g = ctx.createRadialGradient(W * cx, H * cy, 0, W * cx, H * cy, r)
    g.addColorStop(0, `${unit.accent}18`)
    g.addColorStop(1, `${unit.accent}00`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(W * cx, H * cy, r, 0, Math.PI * 2)
    ctx.fill()
  }
  seededNoise(ctx, W, H, 0.03, 6000)

  // 细金边
  ctx.strokeStyle = 'rgba(201,162,39,0.5)'
  ctx.lineWidth = 3
  ctx.strokeRect(38, 38, W - 76, H - 76)
  ctx.strokeStyle = 'rgba(201,162,39,0.18)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(50, 50, W - 100, H - 100)

  // 左上角编号
  ctx.textBaseline = 'top'
  ctx.fillStyle = unit.accent
  ctx.font = `130px ${SERIF}`
  ctx.fillText(unit.index, 104, 96)

  // 编号下的短横线 + 英文副题
  ctx.fillStyle = 'rgba(201,162,39,0.65)'
  ctx.fillRect(104, 258, 92, 4)
  ctx.fillStyle = 'rgba(232,226,212,0.55)'
  ctx.font = `26px "Helvetica Neue",Arial,sans-serif`
  ctx.fillText(unit.subtitle, 104, 292)

  // 竖排主标题（右侧）
  const titleSize = 104
  ctx.font = `700 ${titleSize}px ${SERIF}`
  ctx.fillStyle = '#f7f2e6'
  ctx.textAlign = 'center'
  const titleX = W - 150
  const startY = 132
  for (let i = 0; i < unit.title.length; i += 1) {
    ctx.fillText(unit.title[i], titleX, startY + i * (titleSize + 20))
  }
  ctx.textAlign = 'left'

  // 要点：字更大、更白、行距更松
  ctx.font = `38px ${SERIF}`
  let y = 404
  const lineHeight = 58
  const bodyMax = W - 470
  for (const point of unit.points.slice(0, 4)) {
    ctx.fillStyle = unit.accent
    ctx.beginPath()
    ctx.arc(110, y + 20, 5, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = 'rgba(245,242,234,0.95)'
    for (const line of wrapText(ctx, point, bodyMax)) {
      ctx.fillText(line, 140, y)
      y += lineHeight
    }
    y += 14
  }

  // 印章
  const sealSize = 118
  const sx = 108
  const sy = H - sealSize - 92
  ctx.fillStyle = 'rgba(168,48,42,0.92)'
  ctx.fillRect(sx, sy, sealSize, sealSize)
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'
  ctx.lineWidth = 2.5
  ctx.strokeRect(sx + 9, sy + 9, sealSize - 18, sealSize - 18)
  ctx.fillStyle = '#f6efe2'
  ctx.font = `600 36px ${SERIF}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('民', sx + sealSize / 2, sy + 40)
  ctx.fillText('音', sx + sealSize / 2, sy + 80)
  ctx.textBaseline = 'top'
  ctx.textAlign = 'left'

  // 页脚
  ctx.fillStyle = 'rgba(220,214,200,0.42)'
  ctx.font = `24px ${SERIF}`
  ctx.fillText('省一流课程 · 中国民族民间音乐概论', 258, H - 128)

  return toTexture(canvas, { anisotropy: 16 })
}

/** 地面中心圆盘：回纹 + 课程名 */
export function makeMedallionTexture() {
  const { canvas, ctx } = make2d(1024, 1024)
  const c = 512
  ctx.clearRect(0, 0, 1024, 1024)

  ctx.strokeStyle = 'rgba(201,162,39,0.45)'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(c, c, 470, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(201,162,39,0.22)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(c, c, 430, 0, Math.PI * 2)
  ctx.stroke()

  // 内圈回纹
  ctx.strokeStyle = 'rgba(201,162,39,0.3)'
  for (let i = 0; i < 36; i += 1) {
    const a = (i / 36) * Math.PI * 2
    const r1 = 360
    const r2 = 396
    ctx.beginPath()
    ctx.moveTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1)
    ctx.lineTo(c + Math.cos(a) * r2, c + Math.sin(a) * r2)
    ctx.stroke()
  }

  ctx.fillStyle = 'rgba(232,224,206,0.75)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `600 54px ${SERIF}`
  ctx.fillText('中 国 民 族 民 间 音 乐', c, c - 40)
  ctx.font = `600 54px ${SERIF}`
  ctx.fillText('概 论', c, c + 40)

  return toTexture(canvas)
}

/** 序厅/总览用的柔和渐变背景穹顶 */
export function makeCeilingTexture() {
  const { canvas, ctx } = make2d(512, 512)
  const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 300)
  g.addColorStop(0, '#20252c')
  g.addColorStop(1, '#0a0c0f')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 512, 512)
  seededNoise(ctx, 512, 512, 0.04, 3000)
  return toTexture(canvas)
}
