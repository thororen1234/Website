"use client"

import { useEffect, useRef } from "react"

export default function Stars() {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current!
        const ctx = canvas.getContext("2d")!
        const stars = Array.from({ length: 420 }, () => ({
            x: Math.random(),
            y: Math.random(),
            size: 0.4 + Math.random() ** 6 * 1.5,
            light: 0.25 + Math.random() * 0.75,
        }))

        const observer = new ResizeObserver(() => {
            const width = canvas.clientWidth
            const height = canvas.clientHeight
            canvas.width = width * devicePixelRatio
            canvas.height = height * devicePixelRatio
            ctx.scale(devicePixelRatio, devicePixelRatio)
            for (const star of stars) {
                ctx.fillStyle = `rgba(222,232,255,${star.light})`
                ctx.beginPath()
                ctx.arc(
                    star.x * width,
                    star.y * height,
                    star.size,
                    0,
                    Math.PI * 2,
                )
                ctx.fill()
            }
        })
        observer.observe(canvas)
        return () => observer.disconnect()
    }, [])

    return <canvas ref={ref} className="absolute inset-0 size-full" />
}
