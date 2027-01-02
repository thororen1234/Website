import type { ReactNode } from "react"
import Footer from "@/components/Layout/Footer"
import Header from "@/components/Layout/Header"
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
        <>
            <div className="flex min-h-dvh flex-col">
                <ProfileProvider user={user} badges={badges}>
                    <Header />
                    <main className="flex flex-1 flex-col gap-8 px-3 pt-6">
                        {children}
                    </main>
                </ProfileProvider>
                <Footer />
            </div>
        </>
    )
}
