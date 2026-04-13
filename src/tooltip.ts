let tooltipEl: HTMLDivElement | null = null

function showTooltip(text: string, x: number, y: number) {
  if (!tooltipEl) {
    tooltipEl = document.createElement('div')
    tooltipEl.className = 'tooltip'
    document.body.appendChild(tooltipEl)
  }

  tooltipEl.textContent = text
  tooltipEl.style.left = x + 12 + 'px'
  tooltipEl.style.top = y + 12 + 'px'
  tooltipEl.classList.add('visible')
}

function hideTooltip() {
  if (tooltipEl) {
    tooltipEl.classList.remove('visible')
  }
}
