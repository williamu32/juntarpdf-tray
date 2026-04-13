import "./styles.css";

import './dragGlobal'
import { renderList } from './render'
import { initDropzone } from './dropzone'
import './drag' // drag interno da lista (ok como side-effect)

import { mergePdfs } from './merge'

// 1️⃣ injeta o HTML PRIMEIRO, para depois amarrar os eventos e renderizar a lista
const app = document.getElementById("app") as HTMLDivElement;

app.innerHTML = `
  <div class="app">
    <div id="dropzone" class="dropzone">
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
      <div class="text">Arraste e solte os PDF aqui…</div>
    </div>
    
  <div class="pdf-list" id="pdfList">
    <!-- itens renderizados via TS -->
  </div>

  <button id="mergeBtn" class="merge-btn" disabled>
    Merge PDFs
  </button>

    <div class="actions">
      <button class="action-btn">
        <svg
          class="lucide-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
          <path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"/>
          <path d="M2 13h10"/>
          <path d="m9 16 3-3-3-3"/>
        </svg>

        <span>Selecionar arquivos PDF</span>
      </button>
      <button class="action-btn">
 
        <svg
          class="lucide-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round">
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
          <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>
          <path d="M16 4h2a2 2 0 0 1 2 2v4"/>
          <path d="M21 14H11"/>
          <path d="m15 10-4 4 4 4"/>
        </svg

        <span>Upload from clipboard</span>
      </button>
  </div>
`;


// 2️⃣ só AGORA renderiza a lista
initDropzone()
renderList()


const mergeBtn = document.getElementById('mergeBtn') as HTMLButtonElement
mergeBtn.addEventListener('click', mergePdfs)
