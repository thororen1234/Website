"use client"

import { useEffect, useRef } from "react"

export default function VoicePrint({ active }: { active: boolean }) {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current!
        const ctx = canvas.getContext("2d")!
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches
        let frame = 0

        const draw = (now: number) => {
            const scale = Math.min(devicePixelRatio, 2)
            const width = canvas.clientWidth * scale
            const height = canvas.clientHeight * scale
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width
                canvas.height = height
            }
            ctx.globalCompositeOperation = "source-over"
            ctx.fillStyle = "#0b0716"
            ctx.fillRect(0, 0, width, height)
            ctx.globalCompositeOperation = "lighter"

            const count = 120
            for (let i = 0; i < count; i++) {
                const t = i / count
                const beat = active ? now / 170 : now / 1400
                const swell =
                    0.55 * Math.abs(Math.sin(t * 9 - beat * 0.5)) +
                    0.3 * Math.abs(Math.sin(t * 31 + beat)) +
                    0.15 * Math.abs(Math.sin(t * 77 - beat * 1.7))
                const size =
                    height * (active ? 0.08 + swell * 0.4 : 0.03 + swell * 0.1)
                const x = (0.03 + t * 0.94) * width
                const hue = 8 + t * 215
                const gradient = ctx.createLinearGradient(
                    0,
                    height / 2 - size,
                    0,
                    height / 2 + size,
                )
                const edge = `hsl(${hue} 85% 45% / 0)`
                gradient.addColorStop(0, edge)
                gradient.addColorStop(0.5, `hsl(${hue + 25} 90% 72% / .85)`)
                gradient.addColorStop(1, edge)
                ctx.fillStyle = gradient
                ctx.fillRect(
                    x,
                    height / 2 - size,
                    (width / count) * 0.62,
                    size * 2,
                )
            }
        }

        const tick = (now: number) => {
            draw(now)
            frame = requestAnimationFrame(tick)
        }
        const visible = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame)
            if (!entry.isIntersecting) return
            if (still) draw(0)
            else frame = requestAnimationFrame(tick)
        })
        visible.observe(canvas)

        return () => {
            cancelAnimationFrame(frame)
            visible.disconnect()
        }
    }, [active])

    return <canvas ref={ref} aria-hidden className="size-full" />
}
