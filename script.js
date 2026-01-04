const codes = document.querySelectorAll('.code')

// First input focus
codes[0].focus()

codes.forEach((code, index) => {
  code.addEventListener('keydown', e => {
    if (e.key === 'Backspace') {
      code.value = ''
      if (index > 0) {
        codes[index - 1].focus()
      }
    }
  })

  code.addEventListener('input', e => {
    if (code.value !== '' && index < codes.length - 1) {
      codes[index + 1].focus()
    }
  })
})
