import './pages.css'

const dataUrl = (p) => new URL('data/' + p, document.baseURI)
const revealed = new Set()

const escapeHtml = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

function card(item) {
  const el = document.createElement('div')
  el.className = 'ear-card'
  el.innerHTML = `
    <div class="ear-top">
      <span class="ear-idx">${item.num}</span>
      <div style="min-width:0">
        <div class="ear-answer" data-role="answer" hidden>${escapeHtml(item.title)}</div>
        <div class="ear-hidden" data-role="hidden">？ ？ ？</div>
        <div class="ear-meta" data-role="meta">${escapeHtml(item.category)} · ${escapeHtml(item.genre)}</div>
      </div>
    </div>
    <audio controls preload="metadata" src="${dataUrl(`audio/${item.file}`)}"></audio>
    <div class="ear-actions">
      <button class="btn" type="button" data-role="reveal">揭晓答案</button>
    </div>
    <div class="ear-meta" data-role="detail" hidden>${escapeHtml(item.region)} · ${escapeHtml(item.hint)}</div>
  `
  const answer = el.querySelector('[data-role="answer"]')
  const hidden = el.querySelector('[data-role="hidden"]')
  const meta = el.querySelector('[data-role="meta"]')
  const detail = el.querySelector('[data-role="detail"]')
  const btn = el.querySelector('[data-role="reveal"]')

  meta.textContent = '盲听中 · 先判断体裁与乐种'
  const doReveal = () => {
    if (revealed.has(item.num)) return
    revealed.add(item.num)
    answer.hidden = false
    hidden.hidden = true
    detail.hidden = false
    meta.textContent = `${item.category} · ${item.genre}`
    btn.textContent = '已揭晓'
    btn.disabled = true
    const c = document.querySelector('#count')
    if (c) c.textContent = String(revealed.size)
  }
  btn.addEventListener('click', doReveal)
  el.__reveal = doReveal
  return el
}

async function boot() {
  const res = await fetch(dataUrl('ear.json'))
  const items = await res.json()
  const box = document.querySelector('#groups')
  const groups = [...new Set(items.map((i) => i.group))]
  const cards = []
  for (const g of groups) {
    const sec = document.createElement('section')
    sec.className = 'ear-group'
    const list = items.filter((i) => i.group === g)
    sec.innerHTML = `<h2>${escapeHtml(g.replace('听辨', ' 组'))}<span>${list.length} 段</span></h2>`
    const grid = document.createElement('div')
    grid.className = 'ear-grid'
    for (const it of list) {
      const c = card(it)
      cards.push(c)
      grid.appendChild(c)
    }
    sec.appendChild(grid)
    box.appendChild(sec)
  }

  // 同一时间只放一段，避免叠音
  const audios = [...document.querySelectorAll('audio')]
  for (const a of audios) {
    a.addEventListener('play', () => {
      for (const b of audios) if (b !== a) b.pause()
    })
  }

  document.querySelector('#reveal-all').addEventListener('click', () => {
    for (const c of cards) c.__reveal()
  })
}

boot()
