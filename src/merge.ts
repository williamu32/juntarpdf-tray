import { invoke } from '@tauri-apps/api/core'
import { pdfState } from './state'
import { save } from '@tauri-apps/plugin-dialog'


export async function mergePdfs() {
  if (pdfState.length < 2) return

  const output = await save({
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
    defaultPath: 'merged.pdf',
  })

  if (!output) return

  await invoke('merge_pdfs', {
    payload: {
      inputFiles: pdfState.map(p => p.path),
      outputFile: output,
    },
  })

  // limpa a lista após merge
  pdfState.length = 0
}
