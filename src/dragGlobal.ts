// ✅ HABILITA drag & drop no app inteiro (OBRIGATÓRIO NO WINDOWS)

window.addEventListener('dragover', (e) => {
  e.preventDefault()
})

window.addEventListener('drop', (e) => {
  e.preventDefault()
})
