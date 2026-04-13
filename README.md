Perfeito — vou recriar **seu README.md completo**, já atualizado com **o estado real do projeto hoje**, focado em:

*   ✅ Clareza para humanos
*   ✅ Continuidade por outro LLM
*   ✅ Profissionalismo (sem template genérico)
*   ✅ Documentação do reorder como diferencial

Você pode **substituir todo o conteúdo atual do README** por este abaixo.

***

# 📎 Juntar PDF — Tray App (Tauri + Vanilla TS)

Aplicativo desktop **Tray App** para **juntar (merge) PDFs localmente**, com foco em **UX fluida**, **controle total de ordenação** e **execução offline**.

Inspirado no comportamento de ferramentas como **iLovePDF**, mas executando **100% localmente**.

***

## 🧭 Visão Geral

*   🖥️ App desktop (Tauri v2)
*   📌 Executa como Tray App (janela compacta)
*   📄 Junta múltiplos PDFs em um único arquivo
*   🔄 Permite reordenar PDFs visualmente antes do merge
*   🧠 UX refinada para arrastar, soltar e reorganizar

***

## ✨ Funcionalidades Atuais

### ✅ Dropzone de Arquivos

*   Arrastar e soltar PDFs do sistema
*   Clique para selecionar arquivos
*   Estado vazio ilustrado
*   Feedback visual para erro e validação

### ✅ Lista de PDFs (Grid Responsiva)

*   Exibição em grid (1–3 colunas)
*   Cards com:
    *   Ícone PDF
    *   Nome truncado
    *   Tooltip com nome completo
    *   Botão ❌ remover

### ✅ Reordenação Avançada (Diferencial)

Sistema de reorder **não baseado em HTML Drag & Drop**, com:

*   Pointer Events (`pointerdown / move / up`)
*   *Lift & Float* (ghost flutuante)
*   Placeholder no grid
*   Reordenação em tempo real
*   Snap suave ao soltar
*   Estados visuais claros:
    *   Hover (leve)
    *   Active (clicar e segurar)
    *   Dragging (dominante)

👉 Comportamento inspirado em **iLovePDF / Notion / Framer Motion**.

***

## 🧠 Decisão Arquitetural Importante (ADR)

O sistema de reorder é documentado para evitar regressões:

*   📄 docs/adr/ADR-001-reorder-pointer-based.md

> ⚠️ **Esta decisão não deve ser revertida para HTML Drag & Drop**, pois resolve limitações críticas de UX e WebView no Tauri.

***

## 🧩 Estrutura do Projeto

```text
JUNTARPDF-TRAY
├─ src/           # Frontend (TS + DOM)
├─ src-tauri/     # Backend Rust (Tauri)
├─ docs/
│  └─ adr/        # Decisões arquiteturais
├─ index.html
├─ styles.css
├─ README.md
└─ package.json
```

***

## 🛠️ Tecnologias Utilizadas

*   **Tauri v2**
*   **Vanilla TypeScript**
*   **HTML5 + CSS3**
*   **Pointer Events API**
*   **Vite**

Sem frameworks frontend (React/Vue), por decisão explícita de controle e performance.

***

## 🧪 Ambiente Recomendado

*   ✅ **VS Code**
*   ✅ Extensão **Tauri**
*   ✅ **rust-analyzer**
*   ✅ Node.js + npm

***
