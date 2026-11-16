import jsQR from 'jsqr'
import { router } from 'shared'

router({
  domain: 'www.steamck.com',
  routes: [{ run: main }],
})

function main() {
  const observer = new MutationObserver(() => parseQRCode())
  observer.observe(document.body, { childList: true, subtree: true })
  parseQRCode()
}

function parseQRCode() {
  const canvas = document.querySelector<HTMLCanvasElement>('#zoomQrBox canvas')
  const link = document.querySelector<HTMLElement>('#zoomLink')
  if (!canvas || !link || !canvas.width || !canvas.height) return

  const context = canvas.getContext('2d')
  if (!context) return

  const imageData = context.getImageData(0, 0, canvas.width, canvas.height)
  const result = jsQR(imageData.data, imageData.width, imageData.height)
  if (!result) return

  const existingAnchor = link.querySelector<HTMLAnchorElement>(':scope > a')
  if (
    link.children.length === 1 &&
    existingAnchor?.getAttribute('href') === result.data &&
    existingAnchor.textContent === result.data
  ) {
    return
  }

  const anchor = document.createElement('a')
  anchor.target = '_blank'
  anchor.href = result.data
  anchor.textContent = result.data
  link.replaceChildren(anchor)
}
