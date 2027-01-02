"use client"

import { useEffect, useState, type ReactNode } from "react"

interface Props {
    name: string
    className?: string
    children: ReactNode
}

export default function SkinIntro({ name, className = "", children }: Props) {
    const key = `${name}-intro`
    const [open, setOpen] = useState(
        () =>
            !sessionStorage.getItem(key) &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches,
    )

    useEffect(() => {
        if (!open) return
        const close = () => {
            sessionStorage.setItem(key, "1")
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
    }, [open, key])

    if (!open) return null

    return (
        <div className={`fixed inset-0 z-50 bg-black ${className}`}>
            {children}
        </div>
    )
}
