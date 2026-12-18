// Browser-side A4 PDF generation. The document node is rasterised with
// html2canvas and sliced into A4 pages with jsPDF. Page breaks are moved up to
// the nearest element boundary marked [data-keep] (table rows, totals, terms…),
// so rows and totals are never cut in half. Nothing leaves the browser.
//
// The libraries are imported on demand, so they add nothing to page load.

const A4_W_MM = 210
const A4_H_MM = 297
const CONT_TOP_PX = 44 // top margin on continuation pages (CSS px)
const BOTTOM_PX = 52 // bottom margin reserved on every page (room for page no.)

function computePageSlices(node, pageHeightPx) {
  const origin = node.getBoundingClientRect().top
  const totalHeight = node.scrollHeight
  const blocks = [...node.querySelectorAll('[data-keep]')].map((el) => {
    const r = el.getBoundingClientRect()
    return { top: r.top - origin, bottom: r.bottom - origin }
  })

  // Fits on one page (no page number needed) → no bottom reserve. The
  // document's own bottom padding is blank and may be trimmed to fit.
  const trailing = parseFloat(getComputedStyle(node).paddingBottom) || 0
  if (totalHeight - trailing + 10 <= pageHeightPx)
    return [{ start: 0, end: Math.min(totalHeight, pageHeightPx), topPad: 0 }]

  const slices = []
  let start = 0
  while (start < totalHeight - 1) {
    const topPad = slices.length === 0 ? 0 : CONT_TOP_PX
    const available = pageHeightPx - topPad - BOTTOM_PX
    let end = start + available
    if (end >= totalHeight) {
      end = totalHeight
    } else {
      // Pull the cut up above any block it would split. Repeat because
      // blocks can nest (e.g. a section containing rows).
      let moved = true
      while (moved) {
        moved = false
        for (const b of blocks) {
          if (b.top < end && b.bottom > end && b.top > start + 8) {
            end = b.top
            moved = true
          }
        }
      }
    }
    slices.push({ start, end, topPad })
    start = end
  }
  return slices
}

/**
 * Renders `node` to a multi-page A4 PDF.
 * @returns {Promise<{ blob: Blob, file: File, pages: number }>}
 */
export async function createPdf(node, { fileName, title, footerLabel }) {
  const [{ jsPDF }, { default: html2canvas }] = await Promise.all([
    import('jspdf'),
    import('html2canvas')
  ])
  if (document.fonts?.ready) await document.fonts.ready

  const widthPx = node.offsetWidth
  const pageHeightPx = Math.floor((widthPx * A4_H_MM) / A4_W_MM)
  const slices = computePageSlices(node, pageHeightPx)

  const scale = 2
  const canvas = await html2canvas(node, {
    scale,
    backgroundColor: '#ffffff',
    logging: false,
    useCORS: true,
    width: widthPx,
    height: node.scrollHeight,
    windowWidth: Math.max(widthPx, document.documentElement.clientWidth)
  })

  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true })
  pdf.setProperties({ title: title || fileName, creator: 'Kishore — Estimates & Invoices' })

  const pageCanvas = document.createElement('canvas')
  pageCanvas.width = Math.round(widthPx * scale)
  pageCanvas.height = Math.round(pageHeightPx * scale)
  const ctx = pageCanvas.getContext('2d')

  slices.forEach((s, i) => {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height)
    const sy = Math.round(s.start * scale)
    const sh = Math.round((s.end - s.start) * scale)
    ctx.drawImage(canvas, 0, sy, canvas.width, sh, 0, Math.round(s.topPad * scale), pageCanvas.width, sh)

    if (i > 0) pdf.addPage('a4', 'portrait')
    pdf.addImage(pageCanvas.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, A4_W_MM, A4_H_MM, undefined, 'FAST')

    if (slices.length > 1) {
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(8)
      pdf.setTextColor(140, 140, 150)
      if (footerLabel) pdf.text(footerLabel, 14, A4_H_MM - 7)
      pdf.text(`Page ${i + 1} of ${slices.length}`, A4_W_MM - 14, A4_H_MM - 7, { align: 'right' })
    }
  })

  const blob = pdf.output('blob')
  const file = new File([blob], fileName, { type: 'application/pdf' })
  return { blob, file, pages: slices.length }
}

/** Triggers a download of a Blob without navigating away. */
export function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
