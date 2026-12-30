// Evaluate this expression in a rendered page. It reads layout only.
(() => {
  const root = document.documentElement
  const width = root.clientWidth
  const candidates = []
  const nodes = document.querySelectorAll('body, body *')
  let count = 0
  for (const [index, el] of nodes.entries()) {
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height || getComputedStyle(el).visibility !== 'visible') continue
    if (r.left >= -1 && r.right <= width + 1) continue
    count++
    if (candidates.length >= 40) continue
    let boundary = null
    for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
      const overflow = getComputedStyle(p).overflowX
      if (overflow !== 'visible') {
        boundary = { tag: p.localName, overflow }
        break
      }
    }
    candidates.push({
      index, tag: el.localName, left: Math.floor(r.left), right: Math.ceil(r.right),
      boundary
    })
  }
  return { width, scrollWidth: root.scrollWidth, scrollX: window.scrollX,
    overflowPx: Math.max(0, root.scrollWidth - width), count, candidates }
})()
