// Signature helpers. Everything happens in the browser on a canvas; images are
// kept as data URLs in React state and never uploaded anywhere.

export const INK = '#1f2a5c'
const SCRIPT_FONTS =
  "'Segoe Script', 'Brush Script MT', 'Lucida Handwriting', 'Apple Chancery', 'URW Chancery L', 'Z003', cursive"

/** Crop a canvas to its non-transparent pixels (plus padding) and return a PNG data URL. */
export function trimCanvas(canvas, pad = 8) {
  const ctx = canvas.getContext('2d')
  const { width, height } = canvas
  const data = ctx.getImageData(0, 0, width, height).data
  let top = height, left = width, right = -1, bottom = -1
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 8) {
        if (x < left) left = x
        if (x > right) right = x
        if (y < top) top = y
        if (y > bottom) bottom = y
      }
    }
  }
  if (right < 0) return ''
  left = Math.max(0, left - pad)
  top = Math.max(0, top - pad)
  right = Math.min(width - 1, right + pad)
  bottom = Math.min(height - 1, bottom + pad)
  const out = document.createElement('canvas')
  out.width = right - left + 1
  out.height = bottom - top + 1
  out.getContext('2d').drawImage(canvas, left, top, out.width, out.height, 0, 0, out.width, out.height)
  return out.toDataURL('image/png')
}

/** Render a typed name in a handwriting-style font as a signature image. */
export function typedSignature(text) {
  const value = String(text || '').trim()
  if (!value) return ''
  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 220
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = INK
  ctx.textBaseline = 'middle'
  let size = 96
  ctx.font = `italic ${size}px ${SCRIPT_FONTS}`
  while (ctx.measureText(value).width > canvas.width - 40 && size > 30) {
    size -= 4
    ctx.font = `italic ${size}px ${SCRIPT_FONTS}`
  }
  ctx.fillText(value, 20, canvas.height / 2)
  return trimCanvas(canvas, 6)
}

const readAsDataURL = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = () => reject(new Error('Could not read the file.'))
    r.readAsDataURL(file)
  })

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('That file is not a readable image.'))
    img.src = src
  })

export const MAX_UPLOAD_BYTES = 3 * 1024 * 1024

/**
 * Turn an uploaded signature photo/scan into a compact transparent PNG:
 * scaled down, paper-white background removed, and cropped.
 */
export async function processUpload(file) {
  if (!file) return ''
  if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) throw new Error('Please choose a PNG, JPG or WebP image.')
  if (file.size > MAX_UPLOAD_BYTES) throw new Error('Image is too large (max 3 MB).')
  const img = await loadImage(await readAsDataURL(file))
  const scale = Math.min(1, 900 / img.width, 300 / img.height)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.width * scale))
  canvas.height = Math.max(1, Math.round(img.height * scale))
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  const px = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const d = px.data
  for (let i = 0; i < d.length; i += 4) {
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
    if (lum > 215) d[i + 3] = 0
    else if (lum > 160) d[i + 3] = Math.round(d[i + 3] * ((215 - lum) / 55))
  }
  ctx.putImageData(px, 0, 0)
  const out = trimCanvas(canvas, 4)
  if (!out) throw new Error('No signature found in that image.')
  return out
}
