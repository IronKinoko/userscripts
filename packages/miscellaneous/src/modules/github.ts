import { router } from 'shared'

// 加速代理前缀，可按需替换为其他可用的 gh 代理服务
const PROXY_PREFIX = 'https://v4.gh-proxy.org/'

// 需要走代理加速的资源链接：release 附件、raw 文件、仓库/分支归档、codeload 下载
const ACCELERATE_PATTERN =
  /^https:\/\/(github\.com\/.+\/(releases\/download|archive)\/|raw\.githubusercontent\.com\/|codeload\.github\.com\/)/

router({
  domain: 'github.com',
  routes: [{ run: main }],
})

function main() {
  document.addEventListener('click', handleDownloadClick, true)
}

function handleDownloadClick(event: MouseEvent) {
  if (!event.altKey || !(event.target instanceof Element)) return

  const link = event.target.closest<HTMLAnchorElement>('a[href]')
  const href = link?.getAttribute('href')
  if (!link || !href) return

  // GitHub 下载链接常为相对路径，需先转为绝对地址再匹配
  const absoluteHref = new URL(href, location.origin).href
  if (!ACCELERATE_PATTERN.test(absoluteHref)) return

  const proxyHref = PROXY_PREFIX + absoluteHref
  link.setAttribute('href', proxyHref)
  window.setTimeout(() => {
    if (link.getAttribute('href') === proxyHref) {
      link.setAttribute('href', href)
    }
  }, 0)
}
