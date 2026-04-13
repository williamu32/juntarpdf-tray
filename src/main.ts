import './styles.css'
import './dragGlobal'

import { renderDropzoneList } from './render'
import { initDropzone } from './dropzone'
import { mergePdfs } from './merge'

// ✅ injeta HTML REAL no DOM
const app = document.getElementById('app') as HTMLDivElement

app.innerHTML = `
  <div class="app">
    <div id="dropzone" class="dropzone">
    
      <!-- TEXTO / ESTADO VAZIO -->
      <div id="dropzoneEmpty" class="dropzone-empty">

        <svg
          class="lucide-icon drop-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
            <path d="m18 9-6-6-6 6"/>
            <path d="M12 3v14"/>
            <path d="M5 21h14"/>
        </svg>
        <div class="drop-text">Arraste e solte os PDF aqui…</div>
    </div>
      <!-- LISTA DENTRO DA DROPZONE -->
      <ul id="dropzoneList" class="dropzone-list"></ul>
  </div>
    <button id="mergeBtn" class="merge-btn" disabled>
      Merge PDFs
    </button>
  </div>
`
console.log('🚀 main.ts carregado!')
// ✅ agora os elementos EXISTEM
initDropzone()
renderDropzoneList()

const mergeBtn = document.getElementById('mergeBtn') as HTMLButtonElement
mergeBtn.addEventListener('click', mergePdfs)