"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import Still from "@/components/Layout/Still"
import { createEffects } from "@/components/Paradise/effects"
import { scenes } from "@/components/Paradise/scenes"
import ThemeToggle from "@/components/ThemeToggle"
import { useArrowFocus } from "@/lib/useArrowFocus"

const drift = {
    ember: [0, -0.085],
    embers: [0.05, -0.12],
    petal: [0, 0.035],
    leaf: [0.004, 0.018],
    torch: [0.006, -0.01],
    boat: [-0.045, 0.02],
}

const petals = ["#e9f4ff", "#ff5d8f", "#f4f58a", "#c9b4ff"]

export default function ParadiseStage() {
    const [scene, setScene] = useState<number | null>(null)
    const [shown, setShown] = useState({ top: 0, under: 0 })
    const openRef = useRef(false)
    const windowRef = useRef<HTMLDivElement>(null)
    const sceneRef = useRef<HTMLDivElement>(null)
    const reachRef = useRef(0)
    const topRef = useRef(0)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const navRef = useArrowFocus<HTMLElement>()

    useEffect(() => {
        openRef.current = scene !== null
        topRef.current = shown.top
    }, [scene, shown])

    const open = (index: number) => {
        setScene(index)
        setShown((current) =>
            reachRef.current < 60
                ? { top: index, under: index }
                : current.top === index
                  ? current
                  : { top: index, under: current.top },
        )
    }

    useEffect(() => {
        const canvas = canvasRef.current!
        const ctx = canvas.getContext("2d")!
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches
        let width = 0
        let height = 0
        let frame = 0
        let last = 0
        let moved = -Infinity
        let x = 0
        let y = 0
        let radius = 0
        const target = { x: 0, y: 0 }
        const runEffect = createEffects()

        const sparks = Array.from({ length: 110 }, () => ({
            x: Math.random(),
            y: Math.random(),
            size: 1 + Math.random() * 2.2,
            speed: 0.5 + Math.random(),
            phase: Math.random() * Math.PI * 2,
        }))

        const draw = (now: number, delta: number) => {
            const size = Math.min(width, height)
            if (now - moved > 3500 && !openRef.current) {
                target.x = width * (0.6 + 0.24 * Math.cos(now / 2600))
                target.y = height * (0.45 + 0.2 * Math.sin(now / 1900))
            }
            const goal = openRef.current ? Math.hypot(width, height) * 1.45 : 0
            x += (target.x - x) * Math.min(delta / 110, 1)
            y += (target.y - y) * Math.min(delta / 110, 1)
            radius += (size * 0.38 - radius) * Math.min(delta / 260, 1)
            reachRef.current +=
                (goal - reachRef.current) *
                Math.min(delta / (openRef.current ? 420 : 200), 1)

            for (const [layer, size] of [
                [windowRef.current!, radius],
                [sceneRef.current!, reachRef.current],
            ] as const) {
                layer.style.setProperty("--x", `${x}px`)
                layer.style.setProperty("--y", `${y}px`)
                layer.style.setProperty("--r", `${size}px`)
            }

            ctx.clearRect(0, 0, width, height)
            const { effect } = scenes[topRef.current]
            const reach = reachRef.current * 0.86

            if (reach > 40) {
                ctx.save()
                ctx.beginPath()
                ctx.arc(x, y, reach, 0, Math.PI * 2)
                ctx.clip()
                runEffect(effect, {
                    ctx,
                    width,
                    height,
                    now,
                })
                ctx.restore()
            }

            sparks.forEach((spark, index) => {
                const px = spark.x * width
                const py = spark.y * height
                const away = Math.hypot(px - x, py - y)
                const kind =
                    away < reach
                        ? effect
                        : away < radius * 0.85
                          ? "petal"
                          : "ember"
                if (kind === "candle") {
                    spark.y -= (0.085 * spark.speed * delta) / 1000
                    if (spark.y < -0.05) spark.y = 1.05
                    return
                }

                const [dx, dy] = drift[kind]
                const sway = Math.sin(now / 900 + spark.phase)
                spark.x += ((dx * spark.speed + sway * 0.02) * delta) / 1000
                spark.y += (dy * spark.speed * delta) / 1000
                if (spark.y < -0.05) spark.y = 1.05
                if (spark.y > 1.05) spark.y = -0.05
                if (spark.x < -0.05) spark.x = 1.05
                if (spark.x > 1.05) spark.x = -0.05

                ctx.beginPath()
                if (kind === "petal" || kind === "boat") {
                    const size = spark.size * (kind === "boat" ? 1.25 : 1)
                    ctx.fillStyle =
                        kind === "boat"
                            ? petals[index % petals.length]
                            : "#ffd3e2e0"
                    ctx.ellipse(
                        px,
                        py,
                        size * 2.6,
                        size * (0.5 + 0.9 * Math.abs(sway)),
                        now / 1400 + spark.phase,
                        0,
                        Math.PI * 2,
                    )
                } else if (kind === "leaf") {
                    const shine =
                        Math.sin(now / 420 + spark.phase * 3) ** 8 * 0.75
                    ctx.fillStyle = `rgba(255,${205 + 40 * shine},${110 + 90 * shine},${0.22 + shine})`
                    ctx.ellipse(
                        px,
                        py,
                        spark.size * 1.7,
                        spark.size * (0.4 + Math.abs(sway)),
                        spark.phase + now / 2600,
                        0,
                        Math.PI * 2,
                    )
                } else if (kind === "torch") {
                    ctx.fillStyle = `rgba(255,214,150,${0.16 + 0.2 * Math.abs(sway)})`
                    ctx.arc(px, py, spark.size * 0.75, 0, Math.PI * 2)
                } else {
                    const glow = 0.55 + 0.45 * Math.sin(now / 130 + spark.phase)
                    ctx.fillStyle = `rgba(255,${120 + 70 * glow},50,${0.35 + 0.6 * glow})`
                    if (kind === "embers") {
                        const size = spark.size * Math.max(width / 1400, 1)
                        ctx.ellipse(
                            px,
                            py,
                            size * (1.2 + Math.abs(sway)),
                            size * 0.8,
                            -1.1 + sway * 0.6,
                            0,
                            Math.PI * 2,
                        )
                    } else {
                        ctx.arc(px, py, spark.size, 0, Math.PI * 2)
                    }
                }
                ctx.fill()
            })
        }

        const tick = (now: number) => {
            draw(now, Math.min(now - last, 50))
            last = now
            frame = requestAnimationFrame(tick)
        }

        const resize = new ResizeObserver(() => {
            const scale = Math.min(devicePixelRatio, 2)
            width = canvas.clientWidth
            height = canvas.clientHeight
            canvas.width = width * scale
            canvas.height = height * scale
            ctx.setTransform(scale, 0, 0, scale, 0, 0)
            if (still) draw(0, 1000)
        })
        resize.observe(canvas)

        const visible = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame)
            if (!entry.isIntersecting || still) return
            last = performance.now()
            frame = requestAnimationFrame(tick)
        })
        visible.observe(canvas)

        const move = (event: PointerEvent) => {
            const box = canvas.getBoundingClientRect()
            target.x = event.clientX - box.left
            target.y = event.clientY - box.top
            moved = performance.now()
            if (still) draw(0, 1000)
        }
        window.addEventListener("pointermove", move)

        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            visible.disconnect()
            window.removeEventListener("pointermove", move)
        }
    }, [])

    return (
        <section className="relative h-svh overflow-hidden bg-black">
            <Still
                src="/assets/paradise/hell"
                className="absolute inset-0 size-full object-cover"
            />
            <div ref={windowRef} className="paradise-window absolute inset-0">
                <Still
                    src="/assets/paradise/paradise"
                    className="size-full object-cover"
                />
            </div>
            <div ref={sceneRef} className="paradise-window absolute inset-0">
                {scenes.map(({ href, image, backdrop = image }, index) => (
                    <Still
                        key={href}
                        src={backdrop}
                        className={`absolute inset-0 size-full object-cover ${
                            index === shown.top
                                ? "z-10 transition-opacity duration-300"
                                : index === shown.under
                                  ? ""
                                  : "opacity-0"
                        }`}
                    />
                ))}
            </div>
            <canvas ref={canvasRef} className="absolute inset-0 size-full" />

            <div className="paradise-shadow pointer-events-none absolute inset-0 flex flex-col justify-between p-5 text-white sm:p-10">
                <div className="paradise-brush pointer-events-auto self-start max-sm:absolute max-sm:top-5 max-sm:right-5">
                    <ThemeToggle
                        skin
                        menu="top-full mt-2 max-sm:right-0 sm:left-0"
                    />
                </div>

                <h1 className="paradise-brush text-[min(20vw,32svh)] leading-none tracking-[-.07em]">
                    <span className="block text-[.24em] tracking-normal">
                        Software developer
                    </span>
                    Thororen
                </h1>
            </div>

            <nav
                ref={navRef}
                onMouseLeave={() => setScene(null)}
                className="paradise-brush paradise-shadow absolute inset-x-0 bottom-0 flex justify-between p-5 pb-8 text-white sm:inset-x-auto sm:top-0 sm:right-0 sm:bottom-auto sm:gap-10 sm:p-10"
            >
                {scenes.map(({ href, text, kanji }, index) => (
                    <Link
                        key={href}
                        href={href}
                        onMouseEnter={() => open(index)}
                        onFocus={() => open(index)}
                        onBlur={() => setScene(null)}
                        className={`flex flex-col items-center gap-2 transition-opacity outline-none ${
                            scene === null || scene === index
                                ? ""
                                : "opacity-45"
                        }`}
                    >
                        <span
                            lang="ja"
                            aria-hidden
                            className="text-4xl leading-none [writing-mode:vertical-rl] sm:text-6xl"
                        >
                            {kanji}
                        </span>
                        <span className="text-sm sm:text-xl">{text}</span>
                    </Link>
                ))}
            </nav>
        </section>
    )
}
