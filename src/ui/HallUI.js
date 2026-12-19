/**
 * 展厅 UI 层：底部单元导航、讲解卡、吐司、加载条、自由视角开关。
 * 只碰 DOM，不碰 three.js —— 场景与界面完全解耦，便于单独改版式。
 */
export class HallUI {
  constructor({ units, onSelect, onPlay, onToggleFreeLook }) {
    this.units = units
    this.onSelect = onSelect
    this.onPlay = onPlay
    this.onToggleFreeLook = onToggleFreeLook

    this.nav = document.querySelector('#nav')
    this.card = document.querySelector('#card')
    this.cardIndex = document.querySelector('#card-index-cn')
    this.cardTitle = document.querySelector('#card-title')
    this.cardSubtitle = document.querySelector('#card-subtitle')
    this.cardPoints = document.querySelector('#card-points')
    this.cardWorks = document.querySelector('#card-works')
    this.cardSections = document.querySelector('#card-sections')
    this.cardExam = document.querySelector('#card-exam')
    this.cardLink = document.querySelector('#card-link')
    this.cardBody = this.card?.querySelector('.card-body')
    this.cardScript = document.querySelector('#card-script')
    this.cardPlay = document.querySelector('#card-play')
    this.cardClose = document.querySelector('#card-close')
    this.toastEl = document.querySelector('#toast')
    this.loading = document.querySelector('#loading')
    this.freeLookBtn = document.querySelector('#btn-freelook')

    this.activeIndex = -1
    this.currentUnit = null
    this.toastTimer = 0
    this.buttons = []

    this.#buildNav()
    this.#bindEvents()
  }

  #buildNav() {
    this.#addButton('总览', 'OVERVIEW', -1)
    this.units.forEach((unit, i) => this.#addButton(unit.title, unit.subtitle, i))
  }

  #addButton(label, sub, index) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'nav-btn'
    btn.dataset.index = String(index)
    btn.innerHTML = `<span class="nav-cn">${label}</span><span class="nav-sub">${sub}</span>`
    btn.addEventListener('click', () => this.onSelect(index))
    this.nav.appendChild(btn)
    this.buttons.push({ btn, index })
    return btn
  }

  #bindEvents() {
    this.cardClose.addEventListener('click', () => {
      this.closeCard()
      this.onSelect(-1)
    })

    this.cardPlay.addEventListener('click', () => {
      if (this.currentUnit) this.onPlay(this.currentUnit.id)
    })

    this.freeLookBtn?.addEventListener('click', () => this.onToggleFreeLook())

    window.addEventListener('keydown', (e) => {
      if (e.key >= '1' && e.key <= '9') {
        const i = Number(e.key) - 1
        if (i < this.units.length) this.onSelect(i)
      }
      if (e.key === '0' || e.key === 'Escape') {
        this.closeCard()
        this.onSelect(-1)
      }
      if (e.key === 'f' || e.key === 'F') this.onToggleFreeLook()
      if (e.key === ' ' && this.currentUnit) {
        e.preventDefault()
        this.onPlay(this.currentUnit.id)
      }
    })
  }

  setActive(index) {
    this.activeIndex = index
    for (const item of this.buttons) {
      item.btn.classList.toggle('is-active', item.index === index)
    }
  }

  setFreeLookState(on) {
    if (!this.freeLookBtn) return
    this.freeLookBtn.classList.toggle('is-on', on)
    this.freeLookBtn.textContent = on ? '自由视角 · 开' : '自由视角'
  }

  openCard(unitIndex) {
    const unit = this.units[unitIndex]
    this.currentUnit = unit

    this.cardIndex.textContent = unit.index
    this.cardTitle.textContent = unit.title
    this.cardSubtitle.textContent = unit.subtitle
    this.cardScript.textContent = unit.script
    this.cardPoints.innerHTML = ''
    for (const point of unit.points) {
      const li = document.createElement('li')
      li.textContent = point
      this.cardPoints.appendChild(li)
    }

    // 代表作品：一条一作品，右边挂体裁/地域
    if (this.cardWorks) {
      this.cardWorks.innerHTML = ''
      for (const work of unit.works || []) {
        const li = document.createElement('li')
        li.innerHTML = `<span class="work-name">${work.name}</span><span class="work-note">${work.note}</span>`
        this.cardWorks.appendChild(li)
      }
    }

    // 三段展开：每段小标题 + 定义式说明
    if (this.cardSections) {
      this.cardSections.innerHTML = ''
      for (const section of unit.sections || []) {
        const box = document.createElement('div')
        box.className = 'card-section'
        box.innerHTML = `<h4>${section.h}</h4><p>${section.t}</p>`
        this.cardSections.appendChild(box)
      }
    }

    // 常见考点
    if (this.cardExam) {
      this.cardExam.innerHTML = ''
      if ((unit.exam || []).length) {
        const h = document.createElement('h4')
        h.textContent = '常见考点'
        this.cardExam.appendChild(h)
        for (const item of unit.exam) {
          const li = document.createElement('li')
          li.textContent = item
          this.cardExam.appendChild(li)
        }
      }
    }

    if (this.cardLink && unit.link) {
      this.cardLink.textContent = `→ ${unit.link.label}`
      this.cardLink.href = unit.link.href
      this.cardLink.hidden = false
    } else if (this.cardLink) {
      this.cardLink.hidden = true
    }

    // 换单元时回到卡片顶部
    if (this.cardBody) this.cardBody.scrollTop = 0

    this.card.style.setProperty('--accent', unit.accent)
    this.card.hidden = false
    document.body.classList.add('card-open')
    requestAnimationFrame(() => this.card.classList.add('is-open'))
    this.cardPlay.textContent = '▶ 播放讲解'
  }

  closeCard() {
    this.card.classList.remove('is-open')
    document.body.classList.remove('card-open')
    this.currentUnit = null
    setTimeout(() => {
      this.card.hidden = true
    }, 260)
  }

  setPlayState(state) {
    if (!this.currentUnit) return
    const labels = {
      playing: '⏸ 暂停讲解',
      paused: '▶ 继续播放',
      ended: '▶ 重新播放',
      missing: '▶ 播放讲解（音频待接入）',
      idle: '▶ 播放讲解',
    }
    this.cardPlay.textContent = labels[state] || labels.idle
    this.cardPlay.classList.toggle('is-playing', state === 'playing')
  }

  toast(message, duration = 2600) {
    this.toastEl.textContent = message
    this.toastEl.hidden = false
    clearTimeout(this.toastTimer)
    requestAnimationFrame(() => this.toastEl.classList.add('is-open'))
    this.toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('is-open')
      setTimeout(() => {
        this.toastEl.hidden = true
      }, 240)
    }, duration)
  }

  setLoading(progress) {
    const bar = this.loading.querySelector('.loading-bar i')
    if (bar) bar.style.width = `${Math.round(progress * 100)}%`
  }

  hideLoading() {
    this.setLoading(1)
    setTimeout(() => {
      this.loading.classList.add('is-hidden')
      setTimeout(() => {
        this.loading.hidden = true
      }, 520)
    }, 180)
  }

  fail(message) {
    this.loading.innerHTML = `<div class="loading-inner"><p>${message}</p></div>`
  }
}
