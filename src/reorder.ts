import { pdfState } from './state'
import { renderDropzoneList } from './render'

let draggingEl: HTMLElement | null = null
let ghostEl: HTMLElement | null = null
let startIndex = -1
let currentIndex = -1
let isDragging = false
let hasStartedDrag = false
let offsetX = 0
let offsetY = 0

const DRAG_THRESHOLD = 5

export function enableReorder(li: HTMLElement) {
  li.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('.dropzone-remove')) return

    e.preventDefault()

    draggingEl = li
    startIndex = Number(li.dataset.index)
    currentIndex = startIndex
    isDragging = true
    hasStartedDrag = false

    const rect = li.getBoundingClientRect()
    offsetX = e.clientX - rect.left
    offsetY = e.clientY - rect.top

    li.setPointerCapture(e.pointerId)
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerup', onUp)
  })
}

function onMove(e: PointerEvent) {
  if (!isDragging || !draggingEl) return

  if (!hasStartedDrag) {
    const rect = draggingEl.getBoundingClientRect()
    const dX = Math.abs(e.clientX - (rect.left + offsetX))
    const dY = Math.abs(e.clientY - (rect.top  + offsetY))
    if (dX < DRAG_THRESHOLD && dY < DRAG_THRESHOLD) return
    hasStartedDrag = true
    activateDrag(e)
  }

  if (!ghostEl) return

  // ghost segue o cursor livremente
  ghostEl.style.left = e.clientX - offsetX + 'px'
  ghostEl.style.top  = e.clientY - offsetY + 'px'

  // detecta qual slot o ghost está sobre
  const newIndex = getHoveredIndex(e.clientX, e.clientY)
  if (newIndex !== -1 && newIndex !== currentIndex) {
    movePlaceholder(newIndex)
  }
}

function activateDrag(e: PointerEvent) {
  if (!draggingEl) return

  const rect = draggingEl.getBoundingClientRect()

  // ghost fixo que segue o cursor
  ghostEl = draggingEl.cloneNode(true) as HTMLElement
  ghostEl.classList.add('ghost')
  ghostEl.style.position = 'fixed'
  ghostEl.style.left   = rect.left + 'px'
  ghostEl.style.top    = rect.top  + 'px'
  ghostEl.style.width  = rect.width + 'px'
  ghostEl.style.height = rect.height + 'px'
  ghostEl.style.margin = '0'
  ghostEl.style.zIndex = '9999'
  ghostEl.style.pointerEvents = 'none'
  document.body.appendChild(ghostEl)

  // item original vira placeholder no grid
  draggingEl.classList.add('drag-placeholder')
}

function getHoveredIndex(clientX: number, clientY: number): number {
  const items = [...document.querySelectorAll('.dropzone-item:not(.ghost)')] as HTMLElement[]

  for (let i = 0; i < items.length; i++) {
    const rect = items[i].getBoundingClientRect()
    if (clientX >= rect.left && clientX <= rect.right &&
        clientY >= rect.top  && clientY <= rect.bottom) {
      return i
    }
  }

  // fallback: slot mais próximo dentro de 80px
  let closest = -1
  let closestDist = Infinity
  for (let i = 0; i < items.length; i++) {
    const rect = items[i].getBoundingClientRect()
    const dist = Math.hypot(clientX - (rect.left + rect.width / 2),
                            clientY - (rect.top  + rect.height / 2))
    if (dist < closestDist) { closestDist = dist; closest = i }
  }
  return closestDist < 80 ? closest : -1
}

function movePlaceholder(targetIndex: number) {
  const [moved] = pdfState.splice(currentIndex, 1)
  pdfState.splice(targetIndex, 0, moved)
  currentIndex = targetIndex

  // grid se reorganiza com transição CSS
  renderDropzoneList()

  // marca novo placeholder
  const items = document.querySelectorAll('.dropzone-item:not(.ghost)')
  const placeholder = items[currentIndex] as HTMLElement | undefined
  if (placeholder) placeholder.classList.add('drag-placeholder')
  draggingEl = placeholder ?? null
}

function onUp() {
  document.removeEventListener('pointermove', onMove)
  document.removeEventListener('pointerup', onUp)

  if (!hasStartedDrag || !ghostEl) {
    cleanup()
    return
  }

  // ghost voa até o slot final
  const items = document.querySelectorAll('.dropzone-item:not(.ghost)')
  const target = items[currentIndex] as HTMLElement | undefined

  if (target && ghostEl) {
    const rect = target.getBoundingClientRect()
    ghostEl.style.transition = [
      'left 300ms cubic-bezier(.22,.61,.36,1)',
      'top 300ms cubic-bezier(.22,.61,.36,1)',
      'opacity 180ms ease',
      'transform 180ms ease'
    ].join(', ')
    ghostEl.style.left      = rect.left + 'px'
    ghostEl.style.top       = rect.top  + 'px'
    ghostEl.style.opacity   = '0'
    ghostEl.style.transform = 'scale(0.98)'
    setTimeout(cleanup, 320)
  } else {
    cleanup()
  }
}

function cleanup() {
  const landingIndex = currentIndex

  ghostEl?.remove()
  ghostEl        = null
  draggingEl     = null
  isDragging     = false
  hasStartedDrag = false
  startIndex     = -1
  currentIndex   = -1

  renderDropzoneList()

  // item que pousou aparece suavemente, sem piscar
  requestAnimationFrame(() => {
    const items = document.querySelectorAll('.dropzone-item')
    const landed = items[landingIndex] as HTMLElement | undefined
    if (landed) landed.classList.add('landing')
  })
}