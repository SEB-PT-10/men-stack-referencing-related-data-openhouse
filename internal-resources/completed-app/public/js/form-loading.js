const formElements = document.querySelectorAll('.loading-form')

formElements.forEach((formElement) => {
  const buttonElement = formElement.querySelector('button[type="submit"]')
  const messageElement = formElement.querySelector('.loading-message')

  formElement.addEventListener('submit', () => {
    buttonElement.disabled = true
    messageElement.hidden = false
  })

  window.addEventListener('pageshow', () => {
    buttonElement.disabled = false
    messageElement.hidden = true
  })
})
