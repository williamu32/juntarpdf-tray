import { pdfState } from './state'
import { renderList } from './render'

let draggedIndex: number | null = null

export function addDragEvents(el: HTMLElement) {
  el.addEventListener('dragstart', () => {
    draggedIndex = Number(el.dataset.index)
    el.classList.add('dragging')
  })

  el.addEventListener('dragend', () => {
    el.classList.remove('dragging')
  })

  el.addEventListener('dragover', (e) => {
    e.preventDefault()
  })

  el.addEventListener('drop', () => {
    if (draggedIndex === null) return

    const targetIndex = Number(el.dataset.index)
    const [moved] = pdfState.splice(draggedIndex, 1)

    pdfState.splice(targetIndex, 0, moved)

    draggedIndex = null
    renderList()
  })
}