//your JS code here. If required.
const codes = document.querySelectorAll('.code')

// focus first input on load
codes[0].focus()

codes.forEach((code, index) => {
  code.addEventListener('keydown', e => {
    // allow only digits & backspace
    if (
      e.key !== 'Backspace' &&
      (e.key < '0' || e.key > '9')
    ) {
      e.preventDefault()
    }

    // backspace behavior
    if (e.key === 'Backspace') {
      if (code.value === '' && index > 0) {
        codes[index - 1].focus()
        codes[index - 1].value = ''
      } else {
        code.value = ''
      }
    }
  })

  code.addEventListener('input', e => {
    if (code.value !== '' && index < codes.length - 1) {
      codes[index + 1].focus()
    }
  })
})
