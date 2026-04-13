# ADR-001: Reordenação de PDFs com Pointer Events (Ghost + Placeholder)

## Status
Aceito

## Contexto

O aplicativo **JuntarPDF Tray App** é um aplicativo desktop construído com **Tauri v2**, executado como **Tray App** em Windows/macOS, com uma interface compacta focada em produtividade.

Uma das funcionalidades centrais do app é permitir que o usuário **reordene PDFs antes do merge**, usando uma interface visual fluida e previsível, semelhante ao comportamento observado em ferramentas como **iLovePDF**.

Tentativas iniciais de implementação utilizando **HTML Drag & Drop nativo** apresentaram vários problemas:

- Comportamento inconsistente no WebView do Tauri
- Conflitos entre drag interno (reorder) e drag externo (arquivos do sistema)
- Dificuldade em controlar estados visuais (hover, active, drag)
- UX pouco previsível e difícil de refinar
- Limitações severas de animação e feedback visual

Dado que a reordenação é um ponto crítico da experiência do usuário, decisões arquiteturais precisavam priorizar **controle total de UX** e **estabilidade**.

---

## Decisão

Foi decidido **não utilizar HTML Drag & Drop** para a reordenação interna dos PDFs.

Em vez disso, foi implementado um sistema de **reordenação baseado em Pointer Events**, com as seguintes características:

- Uso de `pointerdown / pointermove / pointerup`
- Entrada em modo de drag apenas após ultrapassar um *drag threshold*
- Criação de um **ghost flutuante** que segue o cursor
- O item original se transforma em um **placeholder** invisível no grid
- O array `pdfState` é reordenado em tempo real à medida que o ghost sobrevoa outras células
- O grid se reorganiza com animações suaves via CSS
- Ao soltar, o ghost anima até a posição final com *fade + snap*

Essa abordagem é inspirada em padrões utilizados por:
- iLovePDF
- Notion
- Framer Motion (Reorder)
- Trello / Figma

---

## Consequências

### Positivas

- Controle completo da experiência de usuário
- Animações suaves e previsíveis
- Separação clara entre:
  - drag externo (sistema → app)
  - reorder interno (grid)
- UX de nível profissional
- Arquitetura resiliente a mudanças futuras
- Código mais fácil de refinar visualmente

### Negativas

- Implementação mais complexa que HTML Drag & Drop
- Maior volume de código
- Necessidade de documentação clara para evitar regressões

---

## Observações Importantes

- Este sistema de reorder é o **ponto mais sensível do app**
- Não deve ser substituído por HTML Drag & Drop nativo
- Melhorias futuras devem focar em refinamento (animação, acessibilidade), não em reescrita
- Hover deve ser leve, Active forte, Drag dominante

---

## Arquivos Relacionados

- `src/reorder.ts` — Motor de reorder
- `src/render.ts` — Renderização da lista
- `src/state.ts` — Estado global
- `styles.css` — Estados visuais (hover / active / dragging / ghost / placeholder)

---

## Decisão Final

✅ **Manter reordenação baseada em Pointer Events com ghost flutuante**  
❌ **Não utilizar HTML Drag & Drop para reorder interno**