"use client"

import Link from "next/link"
import { useState } from "react"
import EpisodeCard from "@/components/Eva/EpisodeCard"
import { episodes } from "@/components/Eva/episodes"
import ThemeToggle from "@/components/ThemeToggle"
import { useArrowFocus } from "@/lib/useArrowFocus"

export default function TitleStage() {
    const [cut, setCut] = useState<number | null>(null)
    const navRef = useArrowFocus<HTMLElement>()

    return (
        <section className="flex h-svh flex-col">
            <div className="@container-size relative flex-1 overflow-hidden">
                <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-10">
                    <h1 className="eva-title text-[min(23cqw,32cqh)] leading-[.84] uppercase">
                        <span className="block text-[.62em]">Software</span>
                        <span className="block text-[.62em]">Developer</span>
                        Thororen
                    </h1>
                    <p className="eva-sans leading-[.95]">
                        <span className="block text-[min(8cqw,7cqh)]">
                            Episode:1
                        </span>
                        <span className="block text-right text-[min(15cqw,15cqh)]">
                            Hi, I&apos;m Thor
                        </span>
                    </p>
                </div>

                {episodes.map((episode, index) => (
                    <div
                        key={episode.href}
                        aria-hidden
                        className={`absolute inset-0 bg-black ${cut === index ? "" : "invisible"}`}
                    >
                        <EpisodeCard episode={episode} />
                    </div>
                ))}

                <div
                    className={`eva-sans absolute top-5 right-5 sm:top-10 sm:right-10 ${cut === null ? "" : "invisible"}`}
                >
                    <ThemeToggle skin />
                </div>
            </div>

            <nav
                ref={navRef}
                onMouseLeave={() => setCut(null)}
                className="eva-sans flex shrink-0 flex-col justify-between bg-black px-5 py-4 sm:flex-row sm:px-10 sm:py-6"
            >
                {episodes.map((episode, index) => (
                    <Link
                        key={episode.href}
                        href={episode.href}
                        onMouseEnter={() => setCut(index)}
                        onFocus={() => setCut(index)}
                        onBlur={() => setCut(null)}
                        className={`flex items-baseline justify-between py-1.5 leading-none outline-none sm:block sm:py-0 ${
                            cut === null || cut === index
                                ? "text-white"
                                : "text-white/35"
                        }`}
                    >
                        <span className="block text-base sm:text-lg">
                            Episode:{episode.number}
                        </span>
                        <span className="block text-3xl sm:text-[min(3.4vw,4rem)]">
                            {episode.text}
                        </span>
                    </Link>
                ))}
            </nav>
        </section>
    )
}
