import { liveRefreshSeconds } from "@/consts"
import { formatDuration } from "@/lib/text"

export const statusInfo: Record<string, { label: string; color: string }> = {
    operational: { label: "Online", color: "#23a55a" },
    degraded_performance: { label: "Degraded", color: "#f0b232" },
    partial_outage: { label: "Partial outage", color: "#f57731" },
    major_outage: { label: "Offline", color: "#f23f43" },
    under_maintenance: { label: "Maintenance", color: "#5865f2" },
}
export const unknownStatus = { label: "Unknown", color: "#949ba4" }

export interface FortniteEvent {
    name: string
    status: string
    impact: string
    url: string | null
    update: string | null
    start: string | null
    end: string | null
    startedAt: string | null
    resolvedAt: string | null
}

type Queue = { wait: number | null } | null | undefined

export interface FortniteStatus {
    status: string
    services: { name: string; status: string }[]
    modes: { name: string; status: string }[]
    queue: Queue
    incidents: FortniteEvent[]
    maintenances: FortniteEvent[]
    version: string | null
    history: FortniteEvent[]
}

export interface FortniteNews {
    version: string | null
    news: { id: string; title: string; body: string; image: string | null }[]
}

export interface ShopItem {
    id: string
    name: string
    images: string[]
    price: number
    regularPrice: number
    colors: string[]
    bundle: boolean
}

export interface FortniteShop {
    date: string
    vbuckIcon: string | null
    sections: { name: string; items: ShopItem[] }[]
}

function record(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null
}

function string(value: unknown) {
    return typeof value === "string" && value ? value : null
}

async function fetchJson(url: string, revalidate: number): Promise<unknown> {
    const res = await fetch(url, {
        cache: "force-cache",
        next: { revalidate },
        signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`${new URL(url).host} responded ${res.status}`)
    return res.json()
}

export function queueLabel(queue: Queue) {
    if (queue === undefined) return "Unknown"
    if (queue === null) return "None"
    return queue.wait !== null ? `~${formatDuration(queue.wait)}` : "Active"
}

export async function getFortniteStatus(): Promise<FortniteStatus | null> {
    try {
        const [summary, queue, incidents, maintenances] = await Promise.all([
            fetchJson(
                "https://status.epicgames.com/api/v2/summary.json",
                liveRefreshSeconds,
            ),
            fetch(
                "https://fortnitewaitingroom-public-service-prod.ol.epicgames.com/waitingroom/api/waitingroom",
                {
                    cache: "force-cache",
                    next: { revalidate: liveRefreshSeconds },
                    signal: AbortSignal.timeout(8000),
                },
            )
                .then(async (res) => {
                    if (res.status === 204) return null
                    if (!res.ok)
                        throw new Error(`Waiting room responded ${res.status}`)
                    const json: unknown = await res.json()
                    return {
                        wait:
                            record(json) &&
                            typeof json.expectedWait === "number"
                                ? json.expectedWait
                                : null,
                    }
                })
                .catch((error) => {
                    console.error("Error fetching Fortnite queue:", error)
                    return undefined
                }),
            fetchJson(
                "https://status.epicgames.com/api/v2/incidents.json",
                300,
            ).catch(() => null),
            fetchJson(
                "https://status.epicgames.com/api/v2/scheduled-maintenances.json",
                300,
            ).catch(() => null),
        ])
        if (!record(summary) || !Array.isArray(summary.components)) return null

        const components = summary.components.filter(record)
        const groups = components.filter(
            (c) => c.group === true && string(c.name)?.includes("Fortnite"),
        )
        const group = groups.find((c) => c.name === "Fortnite")
        if (!group) return null
        const groupIds = groups.map((c) => c.id)

        const events = (json: unknown, key: string) =>
            (record(json) && Array.isArray(json[key]) ? json[key] : [])
                .filter(record)
                .filter(
                    (event) =>
                        Array.isArray(event.components) &&
                        event.components.some(
                            (c) => record(c) && groupIds.includes(c.group_id),
                        ),
                )
                .map((event) => {
                    const updates = Array.isArray(event.incident_updates)
                        ? event.incident_updates.filter(record)
                        : []
                    return {
                        name: string(event.name) ?? "Unknown",
                        status: string(event.status) ?? "unknown",
                        impact: string(event.impact) ?? "none",
                        url: string(event.shortlink),
                        update: string(updates[0]?.body),
                        start: string(event.scheduled_for),
                        end: string(event.scheduled_until),
                        startedAt:
                            string(event.scheduled_for) ??
                            string(event.started_at) ??
                            string(event.created_at),
                        resolvedAt: string(event.resolved_at),
                    }
                })

        return {
            status: string(group.status) ?? "unknown",
            services: components
                .filter((c) => c.group_id === group.id)
                .map((c) => ({
                    name: string(c.name) ?? "Unknown",
                    status: string(c.status) ?? "unknown",
                })),
            modes: groups
                .filter((c) => c !== group)
                .map((c) => ({
                    name: string(c.name) ?? "Unknown",
                    status: string(c.status) ?? "unknown",
                })),
            queue,
            incidents: events(summary, "incidents"),
            maintenances: events(summary, "scheduled_maintenances"),
            version:
                events(maintenances, "scheduled_maintenances")
                    .filter((e) =>
                        ["completed", "in_progress", "verifying"].includes(
                            e.status,
                        ),
                    )
                    .map((e) => e.name.match(/Downtime for v([\d.]+)/)?.[1])
                    .find((v) => v !== undefined) ?? null,
            history: [
                ...events(incidents, "incidents"),
                ...events(maintenances, "scheduled_maintenances"),
            ]
                .filter((e) => e.startedAt && e.resolvedAt)
                .sort((a, b) => b.startedAt!.localeCompare(a.startedAt!))
                .slice(0, 8),
        }
    } catch (error) {
        console.error("Error fetching Fortnite status:", error)
        return null
    }
}

export async function getFortniteNews(): Promise<FortniteNews | null> {
    try {
        const [aes, news] = (await Promise.all([
            fetchJson("https://fortnite-api.com/v2/aes", 300),
            fetchJson("https://fortnite-api.com/v2/news/br", 300),
        ])) as [
            { data?: { build?: string } },
            {
                data?: {
                    motds?: {
                        id: string
                        title?: string
                        body?: string
                        image?: string
                        tileImage?: string
                        hidden?: boolean
                    }[]
                }
            },
        ]

        return {
            version: aes.data?.build?.match(/Release-([\d.]+)/)?.[1] ?? null,
            news: (news.data?.motds ?? [])
                .filter((m) => !m.hidden && m.title)
                .map((m) => ({
                    id: m.id,
                    title: m.title!,
                    body: m.body ?? "",
                    image: m.tileImage ?? m.image ?? null,
                })),
        }
    } catch (error) {
        console.error("Error fetching Fortnite news:", error)
        return null
    }
}

interface ApiCosmetic {
    name?: string
    title?: string
    albumArt?: string
    images?: Record<string, string | undefined>
}

interface ApiShopEntry {
    offerId: string
    devName?: string
    newDisplayAssetPath?: string
    finalPrice: number
    regularPrice: number
    layoutId?: string
    sortPriority?: number
    layout?: { name?: string; rank?: number }
    colors?: Record<string, string | undefined>
    bundle?: { name?: string; image?: string }
    newDisplayAsset?: { renderImages?: { image?: string }[] }
    brItems?: ApiCosmetic[]
    tracks?: ApiCosmetic[]
    cars?: ApiCosmetic[]
    instruments?: ApiCosmetic[]
}

export async function getFortniteShop(): Promise<FortniteShop | null> {
    try {
        const json = (await fetchJson(
            "https://fortnite-api.com/v2/shop",
            300,
        )) as {
            data?: {
                date: string
                vbuckIcon?: string
                entries?: ApiShopEntry[]
            }
        }
        if (!json.data) return null

        const row = (entry: ApiShopEntry) =>
            Number(entry.layoutId?.split(".").at(-1)) || 0
        const entries = (json.data.entries ?? []).sort(
            (a, b) =>
                (b.layout?.rank ?? -Infinity) - (a.layout?.rank ?? -Infinity) ||
                row(b) - row(a) ||
                (b.sortPriority ?? 0) - (a.sortPriority ?? 0),
        )

        const sections = new Map<string, ShopItem[]>()
        for (const entry of entries) {
            const cosmetics = [
                ...(entry.brItems ?? []),
                ...(entry.tracks ?? []),
                ...(entry.cars ?? []),
                ...(entry.instruments ?? []),
            ]
            const cosmetic = cosmetics[0]
            const icons = [
                ...new Map(
                    cosmetics.map((c) => [
                        c.name ?? `track:${c.title}`,
                        c.images?.icon ?? c.images?.large ?? c.albumArt,
                    ]),
                ).values(),
            ].filter((i) => i !== undefined)
            const render = entry.newDisplayAsset?.renderImages?.[0]?.image
            const bundle = !!entry.newDisplayAssetPath?.includes("_Bundle")
            const art = bundle ? (entry.bundle?.image ?? render) : undefined
            const name = entry.layout?.name?.trim() || "Other"
            if (!sections.has(name)) sections.set(name, [])

            sections.get(name)!.push({
                id: entry.offerId,
                bundle,
                name:
                    (bundle
                        ? (entry.bundle?.name ??
                          entry.devName
                              ?.match(/^\[VIRTUAL\]\d+ x (.+?)(?:, | for )/)
                              ?.at(1)
                              ?.concat(" Bundle"))
                        : undefined) ??
                    cosmetic?.name ??
                    cosmetic?.title ??
                    "Unknown",
                images: art
                    ? [art]
                    : icons.length > 0
                      ? icons.slice(0, bundle ? 9 : 1)
                      : render
                        ? [render]
                        : [],
                price: entry.finalPrice,
                regularPrice: entry.regularPrice,
                colors: [entry.colors?.color1, entry.colors?.color3]
                    .filter((c) => c !== undefined)
                    .map((c) => `#${c}`),
            })
        }

        return {
            date: json.data.date,
            vbuckIcon: json.data.vbuckIcon ?? null,
            sections: [...sections].map(([name, items]) => ({ name, items })),
        }
    } catch (error) {
        console.error("Error fetching Fortnite shop:", error)
        return null
    }
}
