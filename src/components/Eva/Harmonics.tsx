"use client"

import { useEffect, useRef } from "react"

const STRANDS = 24
const COLORS = [
    [200, 20, 20],
    [60, 70, 255],
    [235, 70, 225],
]

export default function Harmonics() {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current!
        const ctx = canvas.getContext("2d")!
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches
        let width = 0
        let height = 0
        let frame = 0
        let last = 0
        let phase = 0
        let spread = 1
        let synced = false

        const draw = () => {
            const bar = Math.max(3, height * 0.012)
            const top = bar
            const bottom = height - 44
            const middle = (top + bottom) / 2
            const swing = (bottom - top) * 0.36
            const wave = Math.max(width * 0.8, 560)

            ctx.fillStyle = "#000"
            ctx.fillRect(0, 0, width, height)

            ctx.lineWidth = 1.25
            ctx.globalCompositeOperation = "lighter"
            COLORS.forEach((color, group) => {
                const [r, g, b] = color.map((c) =>
                    Math.round(c + (255 - c) * (1 - spread) * 0.45),
                )
                ctx.strokeStyle = `rgba(${r},${g},${b},.62)`
                for (let i = 0; i < STRANDS; i++) {
                    const offset =
                        phase + i * 0.075 + (group - 1) * 0.42 * spread
                    ctx.beginPath()
                    for (let x = 0; x <= width + 8; x += 8) {
                        const sine = Math.sin((x / wave) * Math.PI * 2 + offset)
                        const y = middle - Math.tanh(sine * 1.5) * 1.1 * swing
                        if (x) ctx.lineTo(x, y)
                        else ctx.moveTo(x, y)
                    }
                    ctx.stroke()
                }
            })
            ctx.globalCompositeOperation = "source-over"

            ctx.fillStyle = "#fff"
            ctx.fillRect(0, 0, width, bar)
            ctx.fillRect(0, bottom, width, bar)

            const unit = Math.max(width / 11, 64)
            ctx.font = '15px "Title Sans"'
            ctx.textAlign = "center"
            const reach = Math.ceil(width / unit / 2)
            for (let n = -reach; n <= reach; n++) {
                const x = width / 2 + n * unit
                ctx.fillRect(x - 1, bottom + bar + 4, 2, 12)
                for (let t = 1; t < 10; t++) {
                    ctx.fillRect(
                        x + (t * unit) / 10,
                        bottom + bar + (t === 5 ? 6 : 10),
                        1,
                        t === 5 ? 9 : 2,
                    )
                }
                ctx.fillText(n > 0 ? `+${n}` : `${n}`, x, height - 6)
            }

            for (let x = width / 2 - unit * 20; x < width; x += unit * 2.5) {
                for (const y of [top + 28, middle, bottom - 28]) {
                    ctx.fillRect(x - 9, y - 0.5, 18, 1.5)
                    ctx.fillRect(x - 0.5, y - 9, 1.5, 18)
                }
            }
            for (let y = top + 14; y < bottom - 8; y += 7) {
                ctx.fillRect(unit * 0.9, y, 9, 2)
            }
        }

        const tick = (now: number) => {
            const delta = Math.min(now - last, 50)
            last = now
            phase -= delta * 0.0007
            spread += ((synced ? 0 : 1) - spread) * Math.min(delta / 260, 1)
            draw()
            frame = requestAnimationFrame(tick)
        }

        const resize = new ResizeObserver(() => {
            const scale = Math.min(devicePixelRatio, 2)
            width = canvas.clientWidth
            height = canvas.clientHeight
            canvas.width = width * scale
            canvas.height = height * scale
            ctx.setTransform(scale, 0, 0, scale, 0, 0)
            draw()
        })
        resize.observe(canvas)

        const visible = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame)
            if (!entry.isIntersecting || still) return
            last = performance.now()
            frame = requestAnimationFrame(tick)
        })
        visible.observe(canvas)

        const sync = () => (synced = true)
        const release = () => (synced = false)
        canvas.addEventListener("pointerenter", sync)
        canvas.addEventListener("pointerleave", release)
        document.fonts.load('15px "Title Sans"').then(draw)

        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            visible.disconnect()
            canvas.removeEventListener("pointerenter", sync)
            canvas.removeEventListener("pointerleave", release)
        }
    }, [])

    return <canvas ref={ref} aria-hidden className="h-[46svh] w-full" />
}
