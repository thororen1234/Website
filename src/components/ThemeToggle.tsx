"use client"

import { Palette } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useSiteTheme } from "@/components/ThemeProvider"
import { skins } from "@/utils/theme"

interface Props {
    skin?: boolean
    menu?: string
}

export default function ThemeToggle({
    skin: plain,
    menu = "top-full right-0 mt-2",
}: Props) {
    const { theme, skin, selectBaseTheme, setSkin } = useSiteTheme()
    const [open, setOpen] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!open) return
        const onPointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
        }
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false)
        }
        document.addEventListener("pointerdown", onPointerDown)
        window.addEventListener("keydown", onKeyDown)
        return () => {
            document.removeEventListener("pointerdown", onPointerDown)
            window.removeEventListener("keydown", onKeyDown)
        }
    }, [open])

    const options = [
        {
            text: "Dark",
            active: skin === "default" && theme === "dark",
            select: () => selectBaseTheme("dark"),
        },
        {
            text: "Light",
            active: skin === "default" && theme === "light",
            select: () => selectBaseTheme("light"),
        },
        ...skins.map(({ id, text }) => ({
            text,
            active: skin === id,
            select: () => setSkin(id),
        })),
    ]

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label="Theme"
                className={
                    plain
                        ? "block cursor-pointer text-xl leading-none [text-transform:inherit] opacity-50 hover:opacity-100"
                        : "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-zinc-100 text-neutral-600 transition-transform hover:bg-zinc-300 active:scale-[.97] dark:border-zinc-800 dark:bg-zinc-900 dark:text-neutral-200 dark:hover:bg-zinc-800"
                }
            >
                {plain ? "Theme" : <Palette size={16} />}
            </button>

            {open && (
                <div
                    role="menu"
                    className={`absolute z-50 flex flex-col ${menu} ${
                        plain
                            ? "bg-white text-xl leading-none whitespace-nowrap text-black"
                            : "w-44 gap-1 rounded-2xl border border-zinc-300 bg-zinc-100 p-2 text-sm font-medium text-neutral-700 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:text-neutral-200"
                    }`}
                >
                    {options.map(({ text, active, select }) => (
                        <button
                            key={text}
                            type="button"
                            role="menuitemradio"
                            aria-checked={active}
                            onClick={() => {
                                select()
                                setOpen(false)
                            }}
                            className={`cursor-pointer text-left ${
                                plain
                                    ? "px-4 py-2 [text-transform:inherit] hover:bg-black hover:text-white"
                                    : "rounded-lg px-3 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                            } ${active && !plain ? "bg-zinc-200 dark:bg-zinc-800" : ""}`}
                        >
                            {text}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
