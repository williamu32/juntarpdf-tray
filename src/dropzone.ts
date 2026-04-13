import { pdfState } from './state'
import { renderDropzoneList } from './render'
import { open } from '@tauri-apps/plugin-dialog'
import { getCurrentWebview } from '@tauri-apps/api/webview'

// ✅ Flag global — sinaliza que o drag é INTERNO (reordenação)
// drag.ts seta para true no dragstart e false no dragend
export let isInternalDrag = false
export function setInternalDrag(val: boolean) {
  isInternalDrag = val
}

export function initDropzone() {
  const dropzone = document.getElementById('dropzone') as HTMLElement | null
  if (!dropzone) return

  function isPdf(name: string) {
    return name.toLowerCase().endsWith('.pdf')
  }

  function alreadyAdded(path: string) {
    return pdfState.some(p => p.path === path)
  }

  function addPdf(name: string, path: string) {
    if (alreadyAdded(path)) return
    pdfState.push({ name, path })
    renderDropzoneList()
  }

  /* ✅ CLIQUE → ABRIR SELETOR */
  dropzone.addEventListener('click', async (e) => {
    // ignora clique em itens da lista
    if ((e.target as HTMLElement).closest('.dropzone-item')) return

    const files = await open({
      multiple: true,
      filters: [{ name: 'PDF', extensions: ['pdf'] }],
    })

    if (!files) return
    const list = Array.isArray(files) ? files : [files]
    for (const path of list) {
      const name = path.split(/[\\/]/).pop()!
      addPdf(name, path)
    }
  })

  /* ✅ DRAG VISUAL — só ativa se for drag externo */
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault()
    if (!isInternalDrag) dropzone.classList.add('drag-over')
  })

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('drag-over')
  })

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault()
    dropzone.classList.remove('drag-over')
    // drop externo via web API — no Tauri o path vem vazio, tratado abaixo
  })

  /* ✅ DROP EXTERNO — via API Tauri (única forma de obter path real) */
  getCurrentWebview().onDragDropEvent((event) => {
    
    console.log('[TAURI] event:', event.payload.type, 'internal?', isInternalDrag)
    
    // 🛑 ignora completamente se for drag interno (reordenação)
    if (isInternalDrag) {
      return
    }

    if (event.payload.type === 'over') {
      dropzone.classList.add('drag-over')
    }

    if (event.payload.type === 'leave') {
      dropzone.classList.remove('drag-over')
    }

    if (event.payload.type === 'drop') {
      dropzone.classList.remove('drag-over')

      const paths: string[] = (event.payload as any).paths ?? []

      for (const path of paths) {
        const name = path.split(/[\\/]/).pop()!

        if (!isPdf(name)) {
          showInvalidFeedback(dropzone)
          continue
        }

        addPdf(name, path)
      }
    }
  })
}

function showInvalidFeedback(el: HTMLElement) {
  el.classList.add('invalid')
  setTimeout(() => el.classList.remove('invalid'), 600)
}