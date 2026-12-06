import {
    ArrowRight,
    Gamepad2,
    History,
    Hourglass,
    Newspaper,
    Server,
    ShoppingBag,
    Tag,
} from "lucide-react"
import Link from "next/link"
import { liveRefreshSeconds } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import {
    getFortniteNews,
    getFortniteStatus,
    queueLabel,
    statusInfo,
    unknownStatus,
} from "@/lib/fortnite"
import { formatDuration } from "@/lib/text"
import Box from "@/components/Base/Box"
import Section from "@/components/Base/Section"
import DiscordEmbed from "@/components/Layout/DiscordEmbed"
import LiveRefresh from "@/components/Widgets/LiveRefresh"
import Widget from "@/components/Widgets/Widget"

export const dynamic = "force-dynamic"

export const metadata = createMetadata({
    title: "Fortnite",
    description:
        "Live Fortnite server status, login queue, downtime, incidents and news.",
    path: "/fortnite",
})

const IMPACT_COLORS: Record<string, string> = {
    minor: "#f0b232",
    major: "#f57731",
    critical: "#f23f43",
    maintenance: "#5865f2",
}

const dateFormat = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
})

const valueClass =
    "flex items-center gap-2 text-lg font-medium text-neutral-800 dark:text-neutral-200"
const subClass = "text-sm text-neutral-500 dark:text-neutral-400"

function timeUntil(date: string | null) {
    const seconds = date ? (Date.parse(date) - Date.now()) / 1000 : 0
    return seconds > 0 ? formatDuration(seconds) : null
}

export default async function Fortnite() {
    const [fortnite, news] = await Promise.all([
        getFortniteStatus(),
        getFortniteNews(),
    ])

    const server = fortnite
        ? (statusInfo[fortnite.status] ?? unknownStatus)
        : unknownStatus
    const active = fortnite?.maintenances.find(
        (m) => m.status === "in_progress" || m.status === "verifying",
    )
    const upcoming = fortnite?.maintenances.find(
        (m) => m.status === "scheduled",
    )
    const downtime = active ?? upcoming
    const ends = timeUntil(active?.end ?? null)
    const starts = timeUntil(upcoming?.start ?? null)
    const shopReset = new Date()
    shopReset.setUTCHours(24, 0, 0, 0)

    return (
        <>
            <DiscordEmbed page="fortnite" />
            <LiveRefresh seconds={liveRefreshSeconds} />

            <Section
                icon={Gamepad2}
                title="Fortnite"
                action={
                    <a
                        href="https://status.epicgames.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-rose-500"
                    >
                        status.epicgames.com
                    </a>
                }
            >
                <Widget icon={Server} title="Servers">
                    <span className={valueClass}>
                        <span
                            className="size-3 shrink-0 rounded-full"
                            style={{ backgroundColor: server.color }}
                        />
                        {server.label}
                    </span>

                    {downtime && (
                        <a
                            href={downtime.url ?? undefined}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex flex-col text-sm"
                        >
                            <span className="text-neutral-800 group-hover:text-rose-500 dark:text-neutral-200">
                                {downtime.name}
                            </span>
                            <span className="text-neutral-500 dark:text-neutral-400">
                                {active
                                    ? ends
                                        ? `Ends in ${ends}`
                                        : active.end
                                          ? "Past its scheduled end"
                                          : "In progress"
                                    : starts
                                      ? `Starts in ${starts}`
                                      : "Starting soon"}
                            </span>
                        </a>
                    )}

                    {fortnite?.incidents.map((incident) => (
                        <a
                            key={incident.name}
                            href={incident.url ?? undefined}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex flex-col text-sm"
                        >
                            <span className="text-neutral-800 group-hover:text-rose-500 dark:text-neutral-200">
                                {incident.name}
                            </span>
                            {incident.update && (
                                <span className="text-neutral-500 dark:text-neutral-400">
                                    {incident.update}
                                </span>
                            )}
                        </a>
                    ))}

                    {fortnite && (
                        <ul className="grid gap-x-4 gap-y-2 border-t border-zinc-300 pt-3 text-sm sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800">
                            {[...fortnite.services, ...fortnite.modes].map(
                                ({ name, status }) => {
                                    const service =
                                        statusInfo[status] ?? unknownStatus
                                    return (
                                        <li
                                            key={name}
                                            title={service.label}
                                            className="flex min-w-0 items-center gap-2"
                                        >
                                            <span
                                                className="size-2.5 shrink-0 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        service.color,
                                                }}
                                            />
                                            <span className="truncate text-neutral-800 dark:text-neutral-200">
                                                {name}
                                            </span>
                                            {status !== fortnite.status && (
                                                <span className="shrink-0 text-neutral-500 dark:text-neutral-400">
                                                    {service.label}
                                                </span>
                                            )}
                                        </li>
                                    )
                                },
                            )}
                        </ul>
                    )}
                </Widget>

                <div className="grid gap-3 sm:grid-cols-3">
                    <Widget icon={Hourglass} title="Login queue">
                        <span className={valueClass}>
                            {queueLabel(fortnite?.queue)}
                        </span>
                    </Widget>

                    <Widget icon={Tag} title="Version">
                        <span className={valueClass}>
                            {fortnite?.version || news?.version
                                ? `v${fortnite?.version ?? news?.version}`
                                : "Unknown"}
                        </span>
                    </Widget>

                    <Link href="/fortnite/shop" className="group flex">
                        <Widget icon={ShoppingBag} title="Item shop">
                            <span className={valueClass}>
                                Resets in{" "}
                                {formatDuration(
                                    (shopReset.getTime() - Date.now()) / 1000,
                                )}
                                <ArrowRight
                                    size={16}
                                    className="ml-auto text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-500"
                                />
                            </span>
                        </Widget>
                    </Link>
                </div>
            </Section>

            {fortnite && fortnite.history.length > 0 && (
                <Section icon={History} title="Recent incidents">
                    <Box compact>
                        <ul className="flex flex-col gap-3">
                            {fortnite.history.map((event) => (
                                <li key={event.url ?? event.name}>
                                    <a
                                        href={event.url ?? undefined}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group flex items-center gap-3 text-sm"
                                    >
                                        <span
                                            className="size-2.5 shrink-0 rounded-full"
                                            style={{
                                                backgroundColor:
                                                    IMPACT_COLORS[
                                                        event.impact
                                                    ] ?? unknownStatus.color,
                                            }}
                                        />
                                        <span className="min-w-0 flex-1 truncate text-neutral-800 group-hover:text-rose-500 dark:text-neutral-200">
                                            {event.name}
                                        </span>
                                        <span className="shrink-0 text-neutral-500 tabular-nums dark:text-neutral-400">
                                            {dateFormat.format(
                                                new Date(event.startedAt!),
                                            )}{" "}
                                            ·{" "}
                                            {formatDuration(
                                                (Date.parse(event.resolvedAt!) -
                                                    Date.parse(
                                                        event.startedAt!,
                                                    )) /
                                                    1000,
                                            )}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </Box>
                </Section>
            )}

            {news && news.news.length > 0 && (
                <Section icon={Newspaper} title="News">
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {news.news.map((item) => (
                            <Box
                                key={item.id}
                                compact
                                className="flex flex-col gap-3"
                            >
                                {item.image && (
                                    <img
                                        src={item.image}
                                        alt=""
                                        loading="lazy"
                                        className="aspect-video w-full rounded-lg object-cover"
                                    />
                                )}
                                <h3 className="font-medium text-neutral-800 dark:text-neutral-200">
                                    {item.title}
                                </h3>
                                <p className={subClass}>{item.body}</p>
                            </Box>
                        ))}
                    </div>
                </Section>
            )}
        </>
    )
}
