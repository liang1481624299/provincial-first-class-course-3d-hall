import './pages.css'

const dataUrl = (p) => new URL('data/' + p, document.baseURI)
const $ = (s) => document.querySelector(s)

const state = {
  meta: null,
  courseId: 'gailun',
  cache: {},
  lecture: 0,
  query: '',
}

async function loadMeta() {
  const res = await fetch(dataUrl('meta.json'))
  return res.json()
}

async function loadCourse(id) {
  if (!state.cache[id]) {
    const res = await fetch(dataUrl(`courses/${id}.json`))
    state.cache[id] = await res.json()
  }
  return state.cache[id]
}

function renderStats() {
  const box = $('#stats')
  const rows = state.meta?.courses || []
  const totalLectures = rows.reduce((n, c) => n + c.lectures, 0)
  const totalChars = rows.reduce((n, c) => n + c.chars, 0)
  box.innerHTML = [
    `${rows.length} 门课`,
    `${totalLectures} 讲`,
    `约 ${(totalChars / 10000).toFixed(1)} 万字讲义`,
    '陈华丽 · 广东第二师范学院',
  ]
    .map((t) => `<span class="stat">${t}</span>`)
    .join('')
}

function renderTabs() {
  const box = $('#tabs')
  box.innerHTML = ''
  for (const c of state.meta.courses) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = c.title
    b.className = c.id === state.courseId ? 'is-active' : ''
    b.addEventListener('click', () => {
      state.courseId = c.id
      state.lecture = 0
      renderTabs()
      renderList()
      renderArticle()
    })
    box.appendChild(b)
  }
}

function filteredLectures(course) {
  const q = state.query.trim()
  if (!q) return course.lectures
  return course.lectures.filter((l) =>
    (l.name + l.subtitle + l.slides.join('')).toLowerCase().includes(q.toLowerCase())
  )
}

function renderList() {
  const course = state.cache[state.courseId]
  const list = $('#list')
  list.innerHTML = ''
  const items = filteredLectures(course)
  if (!items.length) {
    list.innerHTML = '<li class="empty">没有匹配的讲次</li>'
    return
  }
  items.forEach((lec) => {
    const li = document.createElement('li')
    const b = document.createElement('button')
    b.type = 'button'
    const idx = course.lectures.indexOf(lec)
    b.className = idx === state.lecture ? 'is-active' : ''
    b.innerHTML = `<span class="no">${String(lec.no || 0).padStart(2, '0')}</span><span>${escapeHtml(
      shortName(lec)
    )}</span>`
    b.addEventListener('click', () => {
      state.lecture = idx
      renderList()
      renderArticle()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    li.appendChild(b)
    list.appendChild(li)
  })
}

function shortName(lec) {
  const base = (lec.name || '').replace(/^民音\s*/, '').replace(/\.txt$/, '')
  // 「第一讲」这类名字没有信息量，用课件的主题句顶上去
  if (/^第[一二三四五六七八九十百]+讲$/.test(base) && lec.subtitle) {
    const theme = lec.subtitle.replace(/^[・·\s]*第[一二三四五六七八九十百]+讲[・·\s]*/, '').trim()
    const text = theme || base
    return text.length > 28 ? text.slice(0, 28) + '…' : text
  }
  return base
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
}

function splitNotes(text) {
  // 备注行（> 备注：）单独渲染
  const out = []
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('> 备注')) out.push({ note: true, text: line.replace(/^>\s*备注[:：]?/, '') })
    else out.push({ note: false, text: line })
  }
  return out
}

function renderArticle() {
  const course = state.cache[state.courseId]
  const lec = course.lectures[state.lecture]
  const box = $('#article')
  if (!lec) {
    box.innerHTML = '<div class="empty">本课程暂无可读讲次。</div>'
    return
  }
  const slides = (lec.slides || [])
    .map((s, i) => {
      const paras = splitNotes(s)
      const body = paras
        .map((p) => `<p${p.note ? ' class="note"' : ''}>${escapeHtml(p.text)}</p>`)
        .join('')
      return `<section class="slide" data-page="${i + 1}">${body}</section>`
    })
    .join('')

  const prev = course.lectures[state.lecture - 1]
  const next = course.lectures[state.lecture + 1]

  box.innerHTML = `
    <div class="article-head">
      <div class="crumb">${escapeHtml(course.title)} · 第 ${lec.no || '—'} 讲</div>
      <h2>${escapeHtml(shortName(lec))}</h2>
      <p class="theme">${escapeHtml(lec.subtitle || '')}</p>
    </div>
    ${slides || '<div class="empty">这一讲没有提取到文字，可能整页为图片。</div>'}
    <div class="ear-actions" style="margin-top:26px">
      ${prev ? `<button class="btn" id="prev" type="button">← 上一讲：${escapeHtml(shortName(prev))}</button>` : ''}
      ${next ? `<button class="btn primary" id="next" type="button">下一讲：${escapeHtml(shortName(next))} →</button>` : ''}
    </div>
  `
  const p = box.querySelector('#prev')
  const n = box.querySelector('#next')
  if (p)
    p.addEventListener('click', () => {
      state.lecture -= 1
      renderList()
      renderArticle()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  if (n)
    n.addEventListener('click', () => {
      state.lecture += 1
      renderList()
      renderArticle()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  // 深链
  const hash = `#/${state.courseId}/${state.lecture + 1}`
  if (location.hash !== hash) history.replaceState(null, '', hash)
}

function readHash() {
  const m = location.hash.match(/#\/(\w+)\/(\d+)/)
  if (!m) return
  if (state.cache[m[1]]) {
    state.courseId = m[1]
    state.lecture = Math.max(0, Number(m[2]) - 1)
  }
}

async function boot() {
  state.meta = await loadMeta()
  await loadCourse('gailun')
  await loadCourse('lishi')
  readHash()
  renderStats()
  renderTabs()
  renderList()
  renderArticle()

  $('#q').addEventListener('input', (e) => {
    state.query = e.target.value
    renderList()
  })
}

boot()
