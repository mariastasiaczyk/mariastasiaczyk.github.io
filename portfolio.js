const nav = document.querySelector('nav')
const menu = nav.querySelector('button')
const links = nav.querySelector('#links')
function toggle(open) {
  links.hidden = !open
  menu.setAttribute('aria-expanded', open)
  menu.querySelector('span').textContent = open ? '−' : '+'
}
menu.onclick = () => toggle(links.hidden)
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggle(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !links.hidden) {
    toggle(false)
    menu.focus()
  }
})
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('arrived')
    reveal.unobserve(entry.target)
  }
}, { threshold: 0.12 })
document.querySelectorAll('section').forEach(section => reveal.observe(section))
const updateMenu = () => nav.classList.toggle('visible', scrollY > innerHeight * .35)
addEventListener('scroll', updateMenu, {passive:true})
updateMenu()

const dialog = document.querySelector('dialog')
const stage = dialog.querySelector('div')
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = event => { if (event.target === dialog) dialog.close() }
dialog.onclose = () => {
  stage.querySelector('video')?.pause()
  stage.replaceChildren()
}
for (const button of document.querySelectorAll('.zoom, [data-film]')) {
  button.onclick = () => {
    const film = button.dataset.film
    const media = film ? document.createElement('video') : button.firstElementChild.cloneNode()
    if (film) {
      media.controls = media.playsInline = true
      media.poster = button.firstElementChild.src
      media.src = button.dataset.filmSrc || 'media/' + film + '.mp4'
      media.setAttribute('aria-label', button.getAttribute('aria-label'))
    } else {
      media.onclick = () => media.classList.toggle('large')
    }
    stage.replaceChildren(media)
    dialog.showModal()
    if (film) media.play().catch(() => { /* System may require pressing play. */ })
  }
}
