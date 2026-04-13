import { pdfState } from './state'
import { renderDropzoneList } from './render'
import { setInternalDrag } from './dropzone'

let draggedIndex: number | null = null

export function addDragEvents(li: HTMLElement) {

  li.addEventListener('dragstart', (e) => {
    draggedIndex = Number(li.dataset.index)
    setInternalDrag(true)
    li.classList.add('dragging')

    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move'
      const rect = li.getBoundingClientRect()
      e.dataTransfer.setDragImage(li, rect.width / 2, rect.height / 2)
    }
  })

  li.addEventListener('dragover', (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (draggedIndex === null) return

    const targetIndex = Number(li.dataset.index)
    if (targetIndex === draggedIndex) return

    // limpa todos antes de destacar o atual
    document.querySelectorAll('.dropzone-item').forEach(el => {
      el.classList.remove('drop-target-hover')
    })
    li.classList.add('drop-target-hover')
  })

  li.addEventListener('dragleave', (e) => {
    // ✅ só limpa se o mouse saiu do item de verdade (não entrou num filho)
    if (li.contains(e.relatedTarget as Node)) return
    li.classList.remove('drop-target-hover')
  })

  li.addEventListener('drop', (e) => {
    e.preventDefault()
    e.stopPropagation()

    const targetIndex = Number(li.dataset.index)
    if (draggedIndex !== null && targetIndex !== draggedIndex) {
      const [movedItem] = pdfState.splice(draggedIndex, 1)
      pdfState.splice(targetIndex, 0, movedItem)
      renderDropzoneList()
    }

    finalizeDrag()
  })

  li.addEventListener('dragend', () => {
    finalizeDrag()
  })
}

function finalizeDrag() {
  draggedIndex = null
  setInternalDrag(false)
  document.querySelectorAll('.dropzone-item').forEach(el => {
    el.classList.remove('dragging', 'drop-target-hover')
  })
}