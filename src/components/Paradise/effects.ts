export type Effect = "leaf" | "candle" | "torch" | "embers" | "boat"

interface Frame {
    ctx: CanvasRenderingContext2D
    width: number
    height: number
    now: number
}

const ASPECT = 16 / 9

const waver = (time: number) =>
    0.5 * Math.sin(time * 2.1) +
    0.3 * Math.sin(time * 5.3 + 1) +
    0.2 * Math.sin(time * 11.7 + 2)

function cover({ width, height }: Frame) {
    const w = Math.max(width, height * ASPECT)
    const h = w / ASPECT
    const left = (width - w) / 2
    const top = (height - h) / 2
    return {
        w,
        h,
        x: (u: number) => left + u * w,
        y: (v: number) => top + v * h,
    }
}

function glow(
    { ctx, width, height }: Frame,
    x: number,
    y: number,
    radius: number,
    stops: [number, string][],
) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    for (const [at, color] of stops) gradient.addColorStop(at, color)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)
}

function candle(
    frame: Frame,
    buffer: HTMLCanvasElement,
    flame: HTMLImageElement,
) {
    const { ctx, now } = frame
    const area = cover(frame)
    const time = now / 1000
    const [u0, v0, u1, v1] = [0.2578, 0.2618, 0.3637, 0.4938]
    const w = Math.round((u1 - u0) * area.w)
    const h = Math.round((v1 - v0) * area.h)
    const margin = Math.round(w * 0.3)

    const light = waver(time * 1.7)

    if (flame.complete && flame.naturalWidth && w && h) {
        const layer = buffer.getContext("2d")!
        buffer.width = w + margin * 2
        buffer.height = h + margin
        const reach = 1 + 0.13 * waver(time * 1.3 + 4)

        for (let row = 0; row < h + margin; row++) {
            const rise = (h - row + margin) / h
            const source = 1 - rise / (1 + (reach - 1) * Math.min(rise, 1))
            if (source < 0) continue
            layer.drawImage(
                flame,
                0,
                source * flame.naturalHeight,
                flame.naturalWidth,
                flame.naturalHeight / h,
                margin + rise ** 1.7 * w * 0.17 * waver(time * 1.15 - rise),
                row,
                w,
                1,
            )
        }

        ctx.globalAlpha = 0.94 + 0.06 * light
        ctx.drawImage(buffer, area.x(u0) - margin, area.y(v0) - margin)
        ctx.globalAlpha = 1
    }
    const x = area.x(0.311)
    const y = area.y(0.4)
    glow(frame, x, y, area.w * 0.8, [
        [0, "#0000"],
        [0.12, "#0000"],
        [1, `rgba(0,0,0,${0.42 - 0.3 * light})`],
    ])
    ctx.globalCompositeOperation = "lighter"
    glow(frame, x, y, area.w * (0.24 + 0.03 * light), [
        [0, `rgba(255,190,80,${0.2 + 0.13 * light})`],
        [1, "#ffbe5000"],
    ])
    ctx.globalCompositeOperation = "source-over"
}

function torch(frame: Frame) {
    const area = cover(frame)
    const light = waver(frame.now / 620)
    glow(frame, area.x(0), area.y(0.6), area.w * 1.15, [
        [0, `rgba(255,150,50,${0.16 + 0.11 * light})`],
        [0.45, "#ff963200"],
        [1, `rgba(20,6,0,${0.42 - 0.2 * light})`],
    ])
}

function boat(frame: Frame) {
    const { ctx, now } = frame
    const area = cover(frame)
    for (const [speed, v, size] of [
        [26000, 0.9, 0.5],
        [38000, 0.74, 0.62],
        [31000, 0.97, 0.7],
    ]) {
        const u = ((now / speed + v * 3) % 1.8) - 0.4
        ctx.save()
        ctx.translate(area.x(u), area.y(v))
        ctx.scale(1, 0.24)
        const radius = area.w * size * 0.6
        const mist = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
        mist.addColorStop(0, "#a9c6d62e")
        mist.addColorStop(1, "#a9c6d600")
        ctx.fillStyle = mist
        ctx.fillRect(-radius, -radius, radius * 2, radius * 2)
        ctx.restore()
    }
}

export function createEffects() {
    const buffer = document.createElement("canvas")
    const flame = new Image()
    flame.src = "/assets/paradise/flame.webp"

    return (effect: Effect, frame: Frame) => {
        if (effect === "candle") candle(frame, buffer, flame)
        if (effect === "torch") torch(frame)
        if (effect === "boat") boat(frame)
    }
}
