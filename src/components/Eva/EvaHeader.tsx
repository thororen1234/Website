"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import EpisodeCard from "@/components/Eva/EpisodeCard"
import { episodes } from "@/components/Eva/episodes"
import ThemeToggle from "@/components/ThemeToggle"

export default function EvaHeader() {
    const pathname = usePathname()
    const episode = episodes.find(({ href }) => href === pathname)

    return (
        <>
            <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-8 gap-y-1 bg-black px-5 py-3 sm:px-10">
                <Link
                    href="/"
                    className="eva-title text-3xl leading-none uppercase"
                >
                    Thororen
                </Link>
                <nav className="eva-sans flex [scrollbar-width:none] gap-x-5 overflow-x-auto text-xl leading-none max-md:order-last max-md:w-full max-md:justify-between max-md:gap-x-3 max-md:py-1.5 max-md:text-lg md:ml-auto md:gap-x-7">
                    {episodes.map(({ text, href }) => {
                        const active = pathname.startsWith(href)
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={
                                    active
                                        ? "text-white"
                                        : "text-white/45 hover:text-white"
                                }
                            >
                                {text}
                            </Link>
                        )
                    })}
                </nav>
                <div className="eva-sans max-md:ml-auto">
                    <ThemeToggle skin />
                </div>
            </header>

            {episode && (
                <div className="@container-size relative h-[52svh] min-h-72 overflow-hidden">
                    <EpisodeCard episode={episode} />
                </div>
            )}
        </>
    )
}
