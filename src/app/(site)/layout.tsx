import type { ReactNode } from "react"
import SiteShell from "@/components/Layout/SiteShell"
import { getBadges, getDiscordUser } from "@/lib/discord-profile"
import { ProfileProvider } from "@/lib/profile"

export const revalidate = 3600

export default async function SiteLayout({
    children,
}: {
    children: ReactNode
}) {
    const [user, badges] = await Promise.all([getDiscordUser(), getBadges()])

    return (
        <ProfileProvider user={user} badges={badges}>
            <SiteShell>{children}</SiteShell>
        </ProfileProvider>
    )
}
