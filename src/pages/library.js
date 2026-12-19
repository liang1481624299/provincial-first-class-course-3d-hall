import './pages.css'

const dataUrl = (p) => new URL('data/' + p, document.baseURI)
const $ = (s) => document.querySelector(s)
const escapeHtml = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const state = {
  items: [],
  articles: [],
  cat: '全部',
  query: '',
  shown: 40,
  mode: 'items', // items | articles
  active: null,
}

function cats() {
  const set = new Set(state.items.map((i) => i.cat))
  return ['全部', ...set, '长文']
}

function renderChips() {
  const box = $('#chips')
  box.innerHTML = ''
  for (const c of cats()) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'chip' + ((c === state.cat) ? ' is-active' : '')
    b.textContent = c === '长文' ? `长文（${state.articles.length}）` : c
    b.addEventListener('click', () => {
      state.cat = c
      state.mode = c === '长文' ? 'articles' : 'items'
      state.shown = 40
      renderChips()
      render()
    })
    box.appendChild(b)
  }
}

function match(it) {
  const q = state.query.trim().toLowerCase()
  if (!q) return true
  return (it.name + ' ' + (it.region || '') + ' ' + (it.genre || '') + ' ' + (it.text || ''))
    .toLowerCase()
    .includes(q)
}

function filtered() {
  return state.items.filter((i) => (state.cat === '全部' || i.cat === state.cat) && match(i))
}

function renderStats() {
  const box = $('#stats')
  const chars = state.items.reduce((n, i) => n + (i.chars || 0), 0)
  box.innerHTML = [
    `${state.items.length} 个项目正文`,
    `约 ${(chars / 10000).toFixed(0)} 万字`,
    `${state.articles.length} 篇长文`,
    '来源：中国非物质文化遗产网 · 中国艺术研究院',
  ]
    .map((t) => `<span class="stat">${t}</span>`)
    .join('')
}

function renderList() {
  const list = $('#list')
  const items = filtered()
  const slice = items.slice(0, state.shown)
  list.innerHTML = ''
  if (!slice.length) {
    list.innerHTML = '<div class="empty">没有匹配的条目，换个关键词试试。</div>'
  }
  for (const it of slice) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'lib-row' + (state.active === it ? ' is-active' : '')
    b.innerHTML = `<span class="t">${escapeHtml(it.name)}</span>
      <span class="m">${escapeHtml(it.cat)} · ${escapeHtml(it.region || '')} · ${escapeHtml(it.batch || '')}</span>`
    b.addEventListener('click', () => {
      state.active = it
      renderList()
      renderDetail(it)
    })
    list.appendChild(b)
  }
  const more = $('#more')
  more.hidden = items.length <= state.shown
  more.textContent = `加载更多（还有 ${Math.max(0, items.length - state.shown)} 条）`
}

function renderDetail(it) {
  const box = $('#detail')
  box.innerHTML = `
    <h3>${escapeHtml(it.name)}</h3>
    <div class="meta">
      编号 ${escapeHtml(it.num || '—')}　类别 ${escapeHtml(it.cat)}<br />
      批次 ${escapeHtml(it.batch || '—')}　申报地区 ${escapeHtml(it.region || '—')}<br />
      保护单位 ${escapeHtml(it.unit || '—')}
      ${it.url ? `<br /><a href="${escapeHtml(it.url)}" target="_blank" rel="noopener">查看名录原页 ↗</a>` : ''}
    </div>
    <div class="text">${escapeHtml(it.text)}</div>
  `
  box.scrollTop = 0
}

function renderArticles() {
  const box = $('#article-list')
  box.innerHTML = ''
  const q = state.query.trim().toLowerCase()
  const list = state.articles.filter((a) => !q || (a.title + a.text).toLowerCase().includes(q))
  if (!list.length) {
    box.innerHTML = '<div class="empty">没有匹配的文章。</div>'
    return
  }
  for (const a of list) {
    const el = document.createElement('article')
    el.className = 'article-item'
    el.innerHTML = `
      <h3>${escapeHtml(a.title)}</h3>
      <div class="src">${escapeHtml(a.group)}${a.source ? ' · ' + escapeHtml(a.source) : ''} · ${(a.chars / 1000).toFixed(1)} 千字</div>
      <details><summary>展开全文</summary><div class="body">${escapeHtml(a.text)}</div></details>
    `
    box.appendChild(el)
  }
}

function render() {
  const isArticles = state.mode === 'articles'
  $('#list').hidden = isArticles
  $('#more').hidden = isArticles || filtered().length <= state.shown
  $('#articles').hidden = !isArticles
  $('#detail').hidden = isArticles
  if (isArticles) renderArticles()
  else renderList()
}

async function boot() {
  const [libRes, artRes] = await Promise.all([
    fetch(dataUrl('library.json')),
    fetch(dataUrl('articles.json')),
  ])
  const catOrder = { 传统音乐: 1, 传统戏剧: 2, 曲艺: 3, 传统舞蹈: 4 }
  const numOf = (n) => {
    const m = String(n || '').match(/(\d+)/)
    return m ? Number(m[1]) : 9999
  }
  state.items = (await libRes.json()).sort(
    (a, b) =>
      (catOrder[a.cat] || 9) - (catOrder[b.cat] || 9) ||
      numOf(a.num) - numOf(b.num) ||
      a.name.localeCompare(b.name, 'zh')
  )
  state.articles = await artRes.json()

  // 支持从展厅讲解卡直接带着分类跳进来，例如 library.html?cat=曲艺
  const catParam = new URLSearchParams(location.search).get('cat')
  if (catParam) {
    if (catParam === '长文') {
      state.cat = '长文'
      state.mode = 'articles'
    } else if (state.items.some((i) => i.cat === catParam)) {
      state.cat = catParam
    }
  }

  renderStats()
  renderChips()
  render()

  $('#q').addEventListener('input', (e) => {
    state.query = e.target.value
    state.shown = 40
    render()
  })
  $('#more').addEventListener('click', () => {
    state.shown += 60
    renderList()
  })
}

boot()
