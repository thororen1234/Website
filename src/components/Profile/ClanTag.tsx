"use client"

import type { ReactNode } from "react"
import { useProfile } from "@/lib/profile"

interface Props {
    className?: string
    children?: (tag: string) => ReactNode
}

export default function ClanTag({
    className = "gap-1 rounded-md bg-zinc-200 px-2 py-1 text-sm font-medium text-neutral-700 dark:bg-zinc-800 dark:text-neutral-200",
    children = (tag) => tag,
}: Props) {
    const { lanyard } = useProfile()

    const clan = lanyard?.discord_user?.primary_guild
    if (!clan?.tag || !clan.identity_guild_id || !clan.badge) return null

    return (
        <span className={`flex items-center ${className}`}>
            <img
                src={`https://cdn.discordapp.com/clan-badges/${clan.identity_guild_id}/${clan.badge}.png?size=32`}
                alt="Clan Badge"
                className="size-4"
            />
            {children(clan.tag)}
        </span>
    )
}
