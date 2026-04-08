const heroMenu = () => {

  // Get elements from DOM
  const toggleButton = document.querySelector('#menu-toggle')
  const menuItems = document.querySelector('#menu-items')
  const iconStart = document.querySelector('#icon-start')
  const iconClose = document.querySelector('#icon-close')

  // Add functions to buttons / toggle menu 
  toggleButton.addEventListener('click', () => {
    menuItems.classList.toggle('active')
    iconStart.classList.toggle('hide')
    iconClose.classList.toggle('hide')
  })
}

heroMenu()