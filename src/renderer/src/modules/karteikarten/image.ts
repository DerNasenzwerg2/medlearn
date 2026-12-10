/** Liest eine Bilddatei und verkleinert sie auf max. `max` px Kantenlänge (Canvas) → data-URL. */
export async function fileToDataUrl(file: File, max = 1600): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Bitte eine Bilddatei wählen.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image()
      i.onload = () => res(i)
      i.onerror = () => rej(new Error('Das Bild konnte nicht gelesen werden.'))
      i.src = url
    })
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.max(1, Math.round(img.naturalWidth * scale))
    const h = Math.max(1, Math.round(img.naturalHeight * scale))
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas nicht verfügbar.')
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, 0, 0, w, h)
    // PNG für Grafiken mit Transparenz, sonst JPEG (deutlich kleiner)
    return file.type === 'image/png' || file.type === 'image/gif' || file.type === 'image/svg+xml'
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', 0.86)
  } finally {
    URL.revokeObjectURL(url)
  }
}
