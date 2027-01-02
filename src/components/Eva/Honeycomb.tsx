import type { CSSProperties } from "react"
import { socials } from "@/consts"

const ring = [
    [0, 0],
    [0, -1],
    [1, -1],
    [1, 0],
    [0, 1],
    [-1, 1],
    [-1, 0],
]

const filler: number[][] = []
for (let q = -11; q <= 11; q++) {
    for (let row = -5; row <= 5; row++) {
        const r = row - Math.trunc(q / 2)
        if (!ring.some(([a, b]) => a === q && b === r)) filler.push([q, r])
    }
}

const place = ([q, r]: number[]) => ({ "--q": q, "--r": r }) as CSSProperties

export default function Honeycomb() {
    return (
        <div className="eva-comb relative h-[calc(var(--hex)*3)] overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -rotate-12">
                {filler.map((cell) => (
                    <span
                        key={cell.join()}
                        aria-hidden
                        style={place(cell)}
                        className="eva-hex opacity-30"
                    >
                        Emergency
                    </span>
                ))}
                {socials.map((social, index) => (
                    <a
                        key={social.text}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        style={place(ring[index])}
                        className="eva-hex"
                    >
                        {social.text}
                    </a>
                ))}
            </div>
        </div>
    )
}
