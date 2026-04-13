import { pdfState } from './state'
import { enableReorder } from './reorder'

function formatPdfName(filename: string): string {
  const nameWithoutExt = filename.replace(/\.pdf$/i, '')
  return nameWithoutExt.length > 24
    ? nameWithoutExt.slice(0, 24) + '…'
    : nameWithoutExt
}

let tooltipEl: HTMLDivElement | null = null

function showTooltip(text: string, x: number, y: number) {
  if (!tooltipEl) {
    tooltipEl = document.createElement('div')
    tooltipEl.className = 'tooltip'
    document.body.appendChild(tooltipEl)
  }
  tooltipEl.textContent = text
  tooltipEl.style.left = x + 12 + 'px'
  tooltipEl.style.top = y + 12 + 'px'
  tooltipEl.classList.add('visible')
}

function hideTooltip() {
  tooltipEl?.classList.remove('visible')
}

export function renderDropzoneList() {
  const empty = document.getElementById('dropzoneEmpty') as HTMLDivElement | null
  const list = document.getElementById('dropzoneList') as HTMLUListElement | null
  const mergeBtn = document.getElementById('mergeBtn') as HTMLButtonElement | null

  console.log('[RENDER] renderDropzoneList', pdfState.map(p => p.name))

  if (!empty || !list) return

  list.innerHTML = ''

  if (pdfState.length === 0) {
    empty.style.display = 'flex'
    if (mergeBtn) mergeBtn.disabled = true
    return
  }

  empty.style.display = 'none'
  if (mergeBtn) mergeBtn.disabled = pdfState.length < 2

  pdfState.forEach((pdf, index) => {
    const li = document.createElement('li')
    li.className = 'dropzone-item'
    li.draggable = true
    li.dataset.index = String(index)

    // — Ícone PDF —
    const icon = document.createElement('span')
    icon.className = 'pdf-icon'
    icon.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
      </svg>
    `

    // — Nome —
    const nameSpan = document.createElement('span')
    nameSpan.className = 'dropzone-filename'
    nameSpan.textContent = formatPdfName(pdf.name)

    nameSpan.addEventListener('mouseenter', (e) => {
      showTooltip(pdf.name, (e as MouseEvent).clientX, (e as MouseEvent).clientY)
    })
    nameSpan.addEventListener('mousemove', (e) => {
      showTooltip(pdf.name, (e as MouseEvent).clientX, (e as MouseEvent).clientY)
    })
    nameSpan.addEventListener('mouseleave', hideTooltip)

    // — Remover —
    const removeBtn = document.createElement('button')
    removeBtn.className = 'dropzone-remove'
    removeBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    `
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation()
      pdfState.splice(index, 1)
      renderDropzoneList()
    })

    // ✅ evita iniciar drag pelo botão
    removeBtn.addEventListener('mousedown', e => e.stopPropagation())
    removeBtn.addEventListener('dragstart', e => e.preventDefault())

    li.appendChild(icon)
    li.appendChild(nameSpan)
    li.appendChild(removeBtn)
    list.appendChild(li)

    // ✅ drag pelo item inteiro
    enableReorder(li)
  })
}