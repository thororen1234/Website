import type { CSSProperties, ReactNode } from "react"
import VoicePrint from "@/components/Bebop/VoicePrint"
import { discordUserId, information, projects } from "@/consts"
import { isActive } from "@/lib/projects"
import type { useLive } from "@/lib/useLive"

const WIDTH = 1448
const HEIGHT = 1080

const bounty = Number(discordUserId.slice(0, 9)).toLocaleString("en-US")

type Box = [x: number, y: number, width: number, height: number]

function Piece({ box, children }: { box: Box; children: ReactNode }) {
    const [x, y, width, height] = box
    return (
        <div
            className="bebop-piece"
            style={
                {
                    "--u": `${100 / width}cqw`,
                    "--x": x,
                    "--y": y,
                    aspectRatio: `${width} / ${height}`,
                    backgroundSize: `${(WIDTH / width) * 100}%`,
                    backgroundPosition: `${(x / (WIDTH - width)) * 100}% ${(y / (HEIGHT - height)) * 100}%`,
                    "--left": `${(x / WIDTH) * 100}%`,
                    "--top": `${(y / HEIGHT) * 100}%`,
                    "--width": `${(width / WIDTH) * 100}%`,
                } as CSSProperties
            }
        >
            <div className="absolute inset-0">{children}</div>
        </div>
    )
}

interface LineProps {
    at: Box
    size: number
    className?: string
    children: ReactNode
}

function Line({ at, size, className = "", children }: LineProps) {
    const [x, y, width, height] = at
    return (
        <div
            className={`bebop-line-text ${className}`}
            style={
                {
                    "--lx": x,
                    "--ly": y,
                    "--lw": width,
                    "--lh": height,
                    "--ls": size,
                } as CSSProperties
            }
        >
            {children}
        </div>
    )
}

export default function WantedCard({
    live,
}: {
    live: ReturnType<typeof useLive>
}) {
    const { time, online, status, activity, artist } = live

    return (
        <div className="bebop-console bebop-wide text-[#f4f6ff] uppercase">
            <Piece box={[160, 30, 640, 780]}>
                <div className="bebop-screen">
                    <img
                        src="/assets/profile"
                        alt=""
                        draggable={false}
                        className="size-full object-cover select-none"
                    />
                </div>
                <Line
                    at={[243, 160, 525, 66]}
                    size={47}
                    className="text-center"
                >
                    <span className="font-sans font-semibold">₩</span> {bounty}
                </Line>
                <Line
                    at={[243, 655, 525, 50]}
                    size={27}
                    className="text-center"
                >
                    <span className="bg-black px-[.5em] py-[.35em]">
                        {discordUserId}
                    </span>
                </Line>
                <Line
                    at={[466, 750, 290, 30]}
                    size={12.5}
                    className="text-[#8b95c9]"
                >
                    ID no. {discordUserId}
                </Line>
            </Piece>

            <Piece box={[755, 26, 565, 750]}>
                <Line
                    at={[872, 52, 430, 36]}
                    size={26}
                    className="bebop-slab text-center"
                >
                    Wanted criminal
                </Line>
                <Line
                    at={[872, 90, 430, 46]}
                    size={42}
                    className="bebop-slab text-center text-[#ffb04f]"
                >
                    <h2>Thororen</h2>
                </Line>

                <Line at={[890, 212, 340, 32]} size={22} className="bebop-slab">
                    Home
                </Line>
                <Line at={[940, 245, 300, 34]} size={24}>
                    {information[0].text}
                </Line>
                <Line
                    at={[1027, 282, 220, 32]}
                    size={22}
                    className="bebop-slab"
                >
                    Pronouns
                </Line>
                <Line at={[1042, 314, 220, 34]} size={24}>
                    {information[1].text}
                </Line>

                <Line at={[975, 396, 130, 32]} size={22} className="bebop-slab">
                    Status
                </Line>
                <Line at={[1092, 396, 190, 32]} size={23}>
                    {status}
                </Line>
                <Line at={[955, 440, 130, 32]} size={22} className="bebop-slab">
                    Time
                </Line>
                <Line
                    at={[1092, 440, 190, 32]}
                    size={23}
                    className="tabular-nums"
                >
                    {time}
                </Line>

                <Line at={[926, 556, 310, 36]} size={24} className="bebop-slab">
                    Criminal record
                </Line>
                {projects
                    .filter(isActive)
                    .slice(0, 5)
                    .map((project, index) => (
                        <Line
                            key={project.slug}
                            at={[926, 600 + index * 27, 310, 28]}
                            size={22}
                        >
                            {project.title}
                        </Line>
                    ))}
            </Piece>

            <Piece box={[125, 778, 1140, 302]}>
                <div className="bebop-voice">
                    <VoicePrint active={online && activity !== "Nothing"} />
                </div>
                <Line
                    at={[490, 1010, 355, 30]}
                    size={17}
                    className="text-center"
                >
                    {artist ? `${activity}, ${artist}` : activity}
                </Line>
            </Piece>
        </div>
    )
}
