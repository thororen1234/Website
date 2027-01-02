"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Still from "@/components/Layout/Still"
import { scenes } from "@/components/Paradise/scenes"
import ThemeToggle from "@/components/ThemeToggle"

export default function ParadiseHeader() {
    const pathname = usePathname()
    const scene = scenes.find(({ href }) => href === pathname)

    return (
        <>
            <header className="paradise-brush sticky top-0 z-40 flex flex-wrap items-center gap-x-8 gap-y-2 bg-[#0b0807] px-5 py-3 text-white sm:px-10">
                <Link href="/" className="text-3xl leading-none">
                    Thororen
                </Link>
                <nav className="flex gap-x-7 text-xl leading-none max-md:order-last max-md:w-full max-md:justify-between max-md:gap-x-2 max-md:py-1.5 max-md:text-base md:ml-auto">
                    {scenes.map(({ text, href }) => {
                        const active = pathname.startsWith(href)
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={
                                    active
                                        ? "text-[#ff5a4e]"
                                        : "text-white/60 hover:text-white"
                                }
                            >
                                {text}
                            </Link>
                        )
                    })}
                </nav>
                <div className="max-md:ml-auto">
                    <ThemeToggle skin />
                </div>
            </header>

            {scene && (
                <div className="paradise-brush paradise-shadow relative flex h-[52svh] min-h-72 items-end justify-between p-5 text-white sm:p-10">
                    <Still
                        src={scene.image}
                        className="absolute inset-0 size-full mask-b-from-60% object-cover"
                    />
                    <h1 className="relative text-6xl leading-none tracking-[-.07em] sm:text-9xl">
                        {scene.text}
                    </h1>
                    <span
                        aria-hidden
                        lang="ja"
                        className="relative self-start text-7xl leading-none [writing-mode:vertical-rl] sm:text-9xl"
                    >
                        {scene.kanji}
                    </span>
                </div>
            )}
        </>
    )
}
