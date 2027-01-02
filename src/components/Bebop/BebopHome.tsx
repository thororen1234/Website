"use client"

import BebopFooter from "@/components/Bebop/BebopFooter"
import BebopStage from "@/components/Bebop/BebopStage"
import Boxed from "@/components/Bebop/Boxed"
import ProjectWall from "@/components/Bebop/ProjectWall"
import TypeWall from "@/components/Bebop/TypeWall"
import WantedCard from "@/components/Bebop/WantedCard"
import Badges from "@/components/Profile/Badges"
import ClanTag from "@/components/Profile/ClanTag"
import FriendButtons from "@/components/Profile/FriendButtons"
import { bio, socials } from "@/consts"
import { useLive } from "@/lib/useLive"

export default function BebopHome() {
    const live = useLive()

    return (
        <main className="text-white">
            <BebopStage />

            <section className="grid items-center gap-10 px-4 py-20 sm:px-8 lg:py-32 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:gap-16">
                <WantedCard live={live} />

                <div className="flex flex-col items-start gap-6">
                    <p className="bebop-serif text-2xl leading-snug sm:text-3xl 2xl:text-4xl">
                        {bio}
                    </p>
                    <p className="bebop-cowboy min-h-7 max-w-full truncate text-xl text-[#e0a13a]">
                        {live.note}
                    </p>
                    <ClanTag className="gap-2 text-xl text-[#e0a13a]">
                        {(tag) => <Boxed text={tag} />}
                    </ClanTag>
                    <Badges />
                </div>
            </section>

            <ProjectWall />

            <section className="grid grid-cols-[2fr_3fr] gap-6 pt-24 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-32">
                <div className="relative overflow-hidden bg-[#20659b] text-black max-lg:min-h-96 lg:aspect-7/4">
                    <TypeWall />
                    <img
                        src="/assets/bebop/lighter.svg"
                        alt=""
                        draggable={false}
                        className="absolute inset-0 size-full object-cover object-[70%_100%] select-none"
                    />
                </div>
                <nav
                    aria-label="Find me"
                    className="flex max-w-xl flex-col justify-center gap-4 pr-4 text-lg text-[#ee8a4a] sm:gap-5 sm:text-3xl"
                >
                    {socials.map((social, index) => (
                        <a
                            key={social.text}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`outline-none hover:text-white focus-visible:text-white ${index % 2 ? "self-end" : "self-start"}`}
                        >
                            <Boxed text={social.text} />
                        </a>
                    ))}
                </nav>
            </section>

            <section className="flex flex-col items-start gap-5 px-4 pt-24 pb-16 sm:px-8">
                <h2 className="text-xl text-[#9be36b]">
                    <Boxed text="Friends" />
                </h2>
                <FriendButtons />
            </section>

            <BebopFooter />
        </main>
    )
}
