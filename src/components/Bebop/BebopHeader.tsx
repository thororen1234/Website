"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Boxed from "@/components/Bebop/Boxed"
import { sessions } from "@/components/Bebop/sessions"
import ThemeToggle from "@/components/ThemeToggle"

export default function BebopHeader() {
    const pathname = usePathname()
    const session = sessions.find(({ href }) => href === pathname)

    return (
        <>
            <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-8 gap-y-2 bg-black px-4 py-3 sm:px-8">
                <Link
                    href="/"
                    className="bebop-slab text-2xl leading-none text-white"
                >
                    THOROREN
                </Link>
                <nav className="bebop-maru flex gap-x-6 text-base leading-none max-md:order-last max-md:w-full max-md:justify-between max-md:gap-x-2 max-md:py-1.5 max-md:text-sm md:ml-auto">
                    {sessions.map(({ text, href, color }) => {
                        const active = pathname.startsWith(href)
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? "page" : undefined}
                                style={active ? { color } : undefined}
                                className={
                                    active
                                        ? ""
                                        : "text-white/55 hover:text-white"
                                }
                            >
                                {text}
                            </Link>
                        )
                    })}
                </nav>
                <div className="bebop-maru text-white max-md:ml-auto">
                    <ThemeToggle skin />
                </div>
            </header>

            {session && (
                <div className="relative mx-4 h-[46svh] min-h-64 overflow-hidden sm:mx-8">
                    <img
                        src={session.banner}
                        alt=""
                        draggable={false}
                        className="absolute inset-0 size-full object-cover select-none"
                    />
                    <div
                        aria-hidden
                        className="absolute inset-0 grid grid-cols-6 divide-x-[10px] divide-black"
                    >
                        {sessions.map(({ href }) => (
                            <span key={href} />
                        ))}
                        <span />
                    </div>
                    <h1
                        style={{ color: session.color }}
                        className="absolute bottom-0 left-0 bg-black pt-3 pr-4 text-3xl sm:text-6xl"
                    >
                        <Boxed text={session.text} />
                    </h1>
                </div>
            )}
        </>
    )
}
