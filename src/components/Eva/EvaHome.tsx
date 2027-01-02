"use client"

import Link from "next/link"
import EvaFooter from "@/components/Eva/EvaFooter"
import Harmonics from "@/components/Eva/Harmonics"
import Honeycomb from "@/components/Eva/Honeycomb"
import TitleStage from "@/components/Eva/TitleStage"
import Badges from "@/components/Profile/Badges"
import ClanTag from "@/components/Profile/ClanTag"
import FriendButtons from "@/components/Profile/FriendButtons"
import { bio, discordUserId, information, projects } from "@/consts"
import { isActive, yearRange } from "@/lib/projects"
import { useLive } from "@/lib/useLive"

const monitors = Array.from({ length: 6 }, (_, index) =>
    (discordUserId + discordUserId)
        .slice(index * 3, index * 3 + 9)
        .replace(/(..)(....)(...)/, "$1-$2-$3"),
)

export default function EvaHome() {
    const { time, status, note, activity, artist } = useLive()

    return (
        <main>
            <TitleStage />

            <section className="grid items-center gap-10 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:py-32">
                <div
                    aria-hidden
                    className="grid grid-cols-3 gap-1.5 sm:gap-2.5"
                >
                    {monitors.map((code, index) => (
                        <div
                            key={code}
                            className={`eva-monitor flex flex-col overflow-hidden ${index < 3 ? "justify-end" : ""}`}
                        >
                            <img
                                src="/assets/profile"
                                alt=""
                                draggable={false}
                                className="absolute inset-0 size-full scale-125 object-cover mix-blend-multiply select-none"
                            />
                            <span className="eva-segment relative py-1.5 text-center text-[min(2.9vw,1rem)] lg:text-[min(1.35vw,1.5rem)]">
                                {code}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-6">
                    <h2 className="eva-title text-5xl leading-[.9] uppercase sm:text-7xl">
                        The pilot
                    </h2>
                    <p className="max-w-prose text-lg text-white/80">{bio}</p>
                    <div className="eva-sans flex flex-wrap items-center gap-x-6 gap-y-2 text-xl">
                        {information.map(({ text }) => (
                            <span key={text}>{text}</span>
                        ))}
                        <ClanTag className="gap-2 border border-white px-2 py-0.5" />
                    </div>
                    <Badges />
                </div>
            </section>

            <section>
                <div className="flex items-end justify-between px-5 pb-3 sm:px-10">
                    <h2 className="eva-title text-5xl leading-[.9] uppercase sm:text-7xl">
                        Now
                    </h2>
                    <time className="eva-segment text-2xl sm:text-4xl">
                        {time}
                    </time>
                </div>
                <Harmonics />
                <dl className="grid gap-8 px-5 pt-8 sm:grid-cols-2 sm:px-10">
                    <div className="min-h-24 min-w-0">
                        <dt className="eva-sans text-lg text-white/50">
                            Discord
                        </dt>
                        <dd className="eva-sans text-4xl leading-none">
                            {status}
                        </dd>
                        {note && (
                            <dd className="mt-2 truncate text-white/70">
                                {note}
                            </dd>
                        )}
                    </div>
                    <div className="min-h-24 min-w-0 sm:text-right">
                        <dt className="eva-sans text-lg text-white/50">
                            Activity
                        </dt>
                        <dd className="eva-sans truncate text-4xl leading-none">
                            {activity}
                        </dd>
                        {artist && (
                            <dd className="mt-2 truncate text-white/70">
                                {artist}
                            </dd>
                        )}
                    </div>
                </dl>
            </section>

            <section className="pt-24 lg:pt-36">
                <h2 className="eva-title px-5 pb-6 text-5xl leading-[.9] uppercase sm:px-10 sm:text-7xl">
                    Currently
                    <br />
                    building
                </h2>
                {projects.filter(isActive).map((project) => (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="group grid items-end gap-x-10 gap-y-2 px-5 py-4 outline-none hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black sm:px-10 md:grid-cols-[1fr_24rem]"
                    >
                        <span className="eva-sans leading-[.9]">
                            <span className="block text-lg">
                                {yearRange(project)}
                            </span>
                            <span className="block text-[min(13vw,6.5rem)]">
                                {project.title}
                            </span>
                        </span>
                        <span className="opacity-70 group-hover:opacity-100">
                            {project.description}
                        </span>
                    </Link>
                ))}
            </section>

            <section className="pt-24 lg:pt-36">
                <h2 className="sr-only">Find me</h2>
                <Honeycomb />
            </section>

            <section className="flex flex-col gap-6 px-5 pt-24 sm:px-10">
                <h2 className="eva-title text-5xl leading-[.9] uppercase sm:text-7xl">
                    Cast
                </h2>
                <FriendButtons />
            </section>

            <EvaFooter />
        </main>
    )
}
