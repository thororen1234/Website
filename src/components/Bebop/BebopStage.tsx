"use client"

import Link from "next/link"
import Boxed from "@/components/Bebop/Boxed"
import { sessions } from "@/components/Bebop/sessions"
import ThemeToggle from "@/components/ThemeToggle"
import { information } from "@/consts"
import { useArrowFocus } from "@/lib/useArrowFocus"

export default function BebopStage() {
    const navRef = useArrowFocus<HTMLElement>()

    return (
        <section className="flex h-svh flex-col gap-5 p-4 sm:p-8 lg:flex-row lg:gap-10">
            <svg aria-hidden className="absolute size-0">
                <filter id="bebop-rough">
                    <feTurbulence baseFrequency=".055" numOctaves="2" />
                    <feDisplacementMap in="SourceGraphic" scale="4" />
                </filter>
            </svg>

            <div className="@container flex shrink-0 flex-col justify-between gap-4 lg:w-[38%]">
                <h1 aria-label="Thororen" className="text-white">
                    <span
                        aria-hidden
                        className="bebop-slab bebop-rough block text-[28cqw] leading-[.95]"
                    >
                        THOR
                    </span>
                    <span className="bebop-slab my-[1.5cqw] block border-2 text-center text-[6.1cqw] leading-[1.35] tracking-[.04em]">
                        SOFTWARE DEVELOPER
                    </span>
                    <span
                        aria-hidden
                        className="bebop-slab bebop-rough block text-[28cqw] leading-[.95]"
                    >
                        OREN
                    </span>
                </h1>

                <div className="flex items-end justify-between gap-4">
                    <div className="flex flex-wrap items-start gap-1.5 text-base text-[#e0a13a] lg:flex-col lg:text-xl">
                        {information.map(({ text }) => (
                            <Boxed key={text} text={text} />
                        ))}
                    </div>
                    <div className="bebop-maru text-[#e0a13a]">
                        <ThemeToggle
                            skin
                            menu="right-0 max-lg:top-full max-lg:mt-2 lg:bottom-full lg:mb-2"
                        />
                    </div>
                </div>
            </div>

            <nav
                ref={navRef}
                className="bebop-strips flex min-h-0 flex-1 flex-col gap-2 lg:flex-row lg:gap-3"
            >
                {sessions.map(({ text, href, image, color, position }) => (
                    <Link
                        key={href}
                        href={href}
                        className="relative flex-1 basis-0 overflow-hidden transition-[flex-grow] duration-300 ease-out outline-none hover:grow-[4.5] focus-visible:grow-[4.5]"
                    >
                        <img
                            src={image}
                            alt=""
                            draggable={false}
                            style={{ objectPosition: position }}
                            className="absolute inset-0 size-full object-cover select-none"
                        />
                        <span
                            style={{ color }}
                            className="absolute bottom-2 left-2 bg-black p-1.5 text-lg lg:bottom-3 lg:left-3 lg:text-[min(1.35vw,1.6rem)]"
                        >
                            <Boxed text={text} className="bebop-stack" />
                        </span>
                    </Link>
                ))}
            </nav>
        </section>
    )
}
