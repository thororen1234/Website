"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import Still from "@/components/Layout/Still"
import ParadiseFooter from "@/components/Paradise/ParadiseFooter"
import ParadiseStage from "@/components/Paradise/ParadiseStage"
import { useReveal } from "@/components/Paradise/useReveal"
import Badges from "@/components/Profile/Badges"
import ClanTag from "@/components/Profile/ClanTag"
import FriendButtons from "@/components/Profile/FriendButtons"
import { bio, information, projects, socials } from "@/consts"
import { isActive, yearRange } from "@/lib/projects"
import { useLive } from "@/lib/useLive"

const tilts = [-3, 2, -1.5, 3, -2.5, 1.5, -2]

export default function ParadiseHome() {
    const { time, online, status, note, activity, artist } = useLive()
    const pardon = useReveal<HTMLElement>()
    const doors = useReveal<HTMLElement>()

    return (
        <main className="text-white">
            <ParadiseStage />

            <section ref={pardon.ref} className="px-5 py-20 sm:px-10 lg:py-32">
                <div
                    data-open={pardon.open}
                    className="paradise-scroll mx-auto max-w-7xl p-4 sm:px-12 sm:py-8"
                >
                    <div className="paradise-paper flex gap-5 px-5 py-8 sm:gap-12 sm:p-12">
                        <div className="flex min-w-0 flex-1 flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
                            <img
                                src="/assets/profile"
                                alt=""
                                draggable={false}
                                className="size-36 shrink-0 object-cover mix-blend-multiply sepia-[.55] select-none sm:size-72"
                            />
                            <div className="flex min-w-0 flex-col items-start gap-6">
                                <p className="text-lg leading-relaxed font-medium sm:text-2xl">
                                    {bio}
                                </p>
                                <p className="paradise-brush flex flex-wrap items-center gap-x-6 gap-y-3 text-2xl">
                                    {information.map(({ text }) => (
                                        <span key={text}>{text}</span>
                                    ))}
                                    <ClanTag className="gap-2 rounded-[.15em] border-2 border-[#b3221c] px-2.5 pb-0.5 text-[#b3221c]" />
                                </p>
                                <Badges />
                            </div>
                        </div>
                        <div
                            aria-hidden
                            lang="ja"
                            className="paradise-brush flex shrink-0 flex-col items-center justify-between gap-5"
                        >
                            <span className="text-4xl leading-none [writing-mode:vertical-rl] sm:text-5xl">
                                公儀御免状
                            </span>
                            <span className="paradise-seal flex size-12 items-center justify-center text-3xl sm:size-16 sm:text-4xl">
                                雷
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative flex min-h-[85svh] items-end overflow-hidden sm:items-center">
                <Still
                    src="/assets/paradise/now"
                    data-lit={online}
                    className="paradise-candle absolute inset-0 size-full object-cover object-[28%_50%]"
                />
                <div className="paradise-shadow relative flex w-full min-w-0 flex-col gap-6 bg-linear-to-t from-black/80 p-5 pt-20 sm:ml-[50%] sm:w-1/2 sm:bg-none sm:p-10">
                    <div>
                        <p className="paradise-brush text-7xl leading-none sm:text-8xl">
                            {status}
                        </p>
                        <p className="mt-3 min-h-7 truncate text-lg text-white/80">
                            {note}
                        </p>
                    </div>
                    <div>
                        <p className="paradise-brush truncate text-4xl leading-tight">
                            {activity}
                        </p>
                        <p className="min-h-7 truncate text-lg text-white/80">
                            {artist}
                        </p>
                    </div>
                    <time className="text-4xl font-semibold tabular-nums">
                        {time}
                    </time>
                </div>
            </section>

            <section
                ref={doors.ref}
                className="relative min-h-svh overflow-hidden bg-[#0b1512] px-5 py-20 sm:px-10 lg:py-28"
            >
                <div className="mx-auto flex max-w-6xl flex-col">
                    {projects.filter(isActive).map((project) => (
                        <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className="group grid items-baseline gap-x-10 border-b border-[#c9a24a]/30 py-6 outline-none md:grid-cols-[1fr_22rem]"
                        >
                            <span className="paradise-brush text-[min(13vw,5.5rem)] leading-none tracking-[-.05em] text-[#f3e3b8] transition-colors group-hover:text-[#ff5a4e] group-focus-visible:text-[#ff5a4e]">
                                {project.title}
                            </span>
                            <span className="text-white/75 max-md:pt-3">
                                {project.description}
                                <span className="block pt-1 text-sm text-[#c9a24a]">
                                    {yearRange(project)}
                                </span>
                            </span>
                        </Link>
                    ))}
                </div>

                {["left", "right"].map((side) => (
                    <div
                        key={side}
                        aria-hidden
                        data-side={side}
                        data-open={doors.open}
                        className={`paradise-door pointer-events-none absolute inset-y-0 w-1/2 overflow-hidden ${side === "left" ? "left-0" : "right-0"}`}
                    >
                        <Still
                            src="/assets/paradise/doors"
                            className={`absolute inset-y-0 h-full w-[200%] max-w-none object-cover ${side === "left" ? "left-0" : "right-0"}`}
                        />
                    </div>
                ))}
            </section>

            <section className="relative overflow-hidden px-5 pb-16 sm:px-10 sm:pb-24">
                <Still
                    src="/assets/paradise/butterflies"
                    className="absolute inset-0 size-full object-cover brightness-75"
                />
                <nav
                    aria-label="Find me"
                    className="relative flex flex-wrap justify-center gap-x-5 gap-y-8 sm:gap-x-8"
                >
                    {socials.map((social, index) => (
                        <a
                            key={social.text}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            style={
                                {
                                    "--tilt": `${tilts[index % tilts.length]}deg`,
                                } as CSSProperties
                            }
                            className="paradise-strip paradise-paper paradise-brush flex h-64 w-17 items-center justify-center text-3xl sm:h-96 sm:w-26 sm:text-5xl"
                        >
                            {social.text}
                        </a>
                    ))}
                </nav>
            </section>

            <ParadiseFooter>
                <h2 className="sr-only">Friends</h2>
                <FriendButtons
                    className="paradise-beam relative flex flex-wrap justify-center gap-x-6 gap-y-3 px-5 sm:gap-x-12"
                    itemClassName="paradise-ema"
                />
            </ParadiseFooter>
        </main>
    )
}
