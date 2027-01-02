import { discordUserId } from "@/consts"
import { createCache } from "@/lib/daily-cache"
import type { Badge, LanyardData } from "@/types"

const ONE_HOUR = 60 * 60

async function getJson(url: string) {
    const res = await fetch(url, {
        next: { revalidate: ONE_HOUR },
        signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) throw new Error(`${url} responded ${res.status}`)
    return res.json()
}

const users = createCache(
    async (id): Promise<LanyardData["discord_user"]> => {
        const json = await getJson(
            `https://lanyard.equicord.org/v1/users/${id}`,
        )
        return json?.data?.discord_user
    },
    { ttl: ONE_HOUR * 1000 },
)

const badges = createCache(async (id) => {
    const data = await getJson(
        `https://gb.equicord.org/${id}?seperated=true&capitalize=true`,
    )
    const list: Badge[] = []
    Object.entries(data?.badges ?? {}).forEach(([type, entries]) => {
        if (!Array.isArray(entries)) return
        entries.forEach((badge) => {
            if (badge?.badge) {
                list.push({
                    tooltip: `${type}: ${badge.tooltip}`,
                    icon: badge.badge,
                })
            }
        })
    })
    return list
})

export const getDiscordUser = () => users(discordUserId)
export const getBadges = () => badges(discordUserId)
