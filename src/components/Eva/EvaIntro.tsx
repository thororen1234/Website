"use client"

import { useEffect, useState } from "react"

export default function EvaIntro() {
    const [open, setOpen] = useState(
        () =>
            !sessionStorage.getItem("eva-intro") &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches,
    )

    useEffect(() => {
        if (!open) return
        const close = () => {
            sessionStorage.setItem("eva-intro", "1")
            setOpen(false)
        }
        const timer = setTimeout(close, 1800)
        window.addEventListener("keydown", close)
        window.addEventListener("pointerdown", close)
        return () => {
            clearTimeout(timer)
            window.removeEventListener("keydown", close)
            window.removeEventListener("pointerdown", close)
        }
    }, [open])

    if (!open) return null

    return (
        <div
            lang="ja"
            className="eva-title eva-mincho fixed inset-0 z-50 flex items-center justify-center bg-black text-[min(9vw,5rem)]"
        >
            時に、西暦{new Date().getFullYear()}年
        </div>
    )
}
