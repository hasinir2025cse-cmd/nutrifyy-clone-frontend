import { useEffect, useRef } from 'react'
import './DitherVeil.css'

// Dither Veil: a portrait starts as a 1-bit dither image.
// Moving the pointer reveals the original colour image and leaves a fading trail.
function DitherVeil({
  src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
  alt = 'Portrait used for the Dither Veil effect'
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return undefined

    const ctx = canvas.getContext('2d', { alpha: false })
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.src = src

    let width = 1
    let height = 1
    let columns = 1
    let rows = 1
    let reveal = new Float32Array(1)
    let ditherCanvas
    let ditherContext
    let maskCanvas
    let maskContext
    let colourCanvas
    let colourContext
    let frameId = 0
    let lastFrame = 0
    let pointer = { x: -1000, y: -1000, active: false }
    let disposed = false

    const cellSize = 5
    const bayer = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ]

    function resize() {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, Math.floor(rect.width * dpr))
      height = Math.max(1, Math.floor(rect.height * dpr))
      canvas.width = width
      canvas.height = height
      canvas.style.width = '100%'
      canvas.style.height = '100%'

      columns = Math.max(1, Math.ceil(width / cellSize))
      rows = Math.max(1, Math.ceil(height / cellSize))
      reveal = new Float32Array(columns * rows)

      ditherCanvas = document.createElement('canvas')
      ditherCanvas.width = columns
      ditherCanvas.height = rows
      ditherContext = ditherCanvas.getContext('2d', { willReadFrequently: true })

      maskCanvas = document.createElement('canvas')
      maskCanvas.width = columns
      maskCanvas.height = rows
      maskContext = maskCanvas.getContext('2d')

      colourCanvas = document.createElement('canvas')
      colourCanvas.width = width
      colourCanvas.height = height
      colourContext = colourCanvas.getContext('2d')
      renderDither()
    }

    function drawCover(target, targetWidth, targetHeight) {
      const scale = Math.max(targetWidth / image.naturalWidth, targetHeight / image.naturalHeight)
      const drawWidth = image.naturalWidth * scale
      const drawHeight = image.naturalHeight * scale
      const x = (targetWidth - drawWidth) / 2
      const y = (targetHeight - drawHeight) / 2
      target.drawImage(image, x, y, drawWidth, drawHeight)
    }

    function renderDither() {
      if (!image.complete || !image.naturalWidth || !ditherContext) return
      ditherContext.clearRect(0, 0, columns, rows)
      drawCover(ditherContext, columns, rows)

      const pixels = ditherContext.getImageData(0, 0, columns, rows)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const index = (y * columns + x) * 4
          const grey = (
            pixels.data[index] * 0.2126 +
            pixels.data[index + 1] * 0.7152 +
            pixels.data[index + 2] * 0.0722
          ) / 255
          const threshold = (bayer[y % 4][x % 4] + 0.5) / 16
          const value = grey > threshold ? 255 : 12
          pixels.data[index] = value
          pixels.data[index + 1] = value
          pixels.data[index + 2] = value
          pixels.data[index + 3] = 255
        }
      }
      ditherContext.putImageData(pixels, 0, 0)
    }

    function updateReveal() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const px = pointer.x * dpr
      const py = pointer.y * dpr
      const radius = 145 * dpr
      const radiusSquared = radius * radius

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const index = y * columns + x
          reveal[index] *= 0.975
          if (pointer.active) {
            const dx = x * cellSize + cellSize / 2 - px
            const dy = y * cellSize + cellSize / 2 - py
            const distanceSquared = dx * dx + dy * dy
            if (distanceSquared < radiusSquared) {
              const strength = 1 - Math.sqrt(distanceSquared) / radius
              reveal[index] = Math.max(reveal[index], strength)
            }
          }
        }
      }
    }

    function paint() {
      if (!image.complete || !image.naturalWidth) return

      ctx.fillStyle = '#111'
      ctx.fillRect(0, 0, width, height)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(ditherCanvas, 0, 0, width, height)

      const maskPixels = maskContext.createImageData(columns, rows)
      for (let i = 0; i < reveal.length; i++) {
        maskPixels.data[i * 4] = 255
        maskPixels.data[i * 4 + 1] = 255
        maskPixels.data[i * 4 + 2] = 255
        maskPixels.data[i * 4 + 3] = Math.round(Math.min(1, reveal[i]) * 255)
      }
      maskContext.putImageData(maskPixels, 0, 0)

      colourContext.clearRect(0, 0, width, height)
      colourContext.globalCompositeOperation = 'source-over'
      drawCover(colourContext, width, height)
      colourContext.globalCompositeOperation = 'destination-in'
      colourContext.imageSmoothingEnabled = false
      colourContext.drawImage(maskCanvas, 0, 0, width, height)
      colourContext.globalCompositeOperation = 'source-over'

      ctx.drawImage(colourCanvas, 0, 0)
      ctx.imageSmoothingEnabled = true
    }

    function animate(time) {
      if (disposed) return
      frameId = window.requestAnimationFrame(animate)
      if (time - lastFrame < 32) return
      lastFrame = time
      updateReveal()
      paint()
    }

    function onPointerMove(event) {
      const rect = container.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }

    function onPointerLeave() {
      pointer.active = false
    }

    image.onload = () => {
      if (disposed) return
      resize()
      frameId = window.requestAnimationFrame(animate)
    }

    image.onerror = () => {
      container.classList.add('dither-veil-error')
    }

    const observer = new ResizeObserver(resize)
    observer.observe(container)
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    return () => {
      disposed = true
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      image.onload = null
      image.onerror = null
    }
  }, [src])

  return (
    <div className="dither-veil" ref={containerRef} role="img" aria-label={alt}>
      <canvas ref={canvasRef} />
      <span className="dither-veil-hint">MOVE YOUR CURSOR TO REVEAL</span>
    </div>
  )
}

export default DitherVeil
