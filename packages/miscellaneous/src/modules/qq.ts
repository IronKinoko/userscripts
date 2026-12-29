import { router } from 'shared'

router({
  domain: 'c.pc.qq.com',
  routes: [{ run: qqRedirect }],
})

function removeEndSplit(str: string) {
  return str.endsWith('/') ? str.slice(0, -1) : str
}

function qqRedirect() {
  const url = new URL(window.location.href)

  if (url.pathname === '/middlem.html') {
    const target = url.searchParams.get('pfurl')
    if (target) window.location.replace(removeEndSplit(target))
  }

  if (url.pathname === '/ios.html') {
    const target = url.searchParams.get('url')
    if (target) window.location.replace(removeEndSplit(target))
  }
}
