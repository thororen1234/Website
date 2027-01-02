import { readFile } from "fs/promises"
import path from "path"
import { bio, information } from "@/consts"
import { getDiscordUser } from "@/lib/discord-profile"
import { ogTag, renderOgCard } from "@/lib/og"
import { excerpt } from "@/lib/text"

export const dynamic = "force-dynamic"

async function loadAvatar() {
    const user = await getDiscordUser()
    if (user?.id && user.avatar) {
        try {
            const res = await fetch(
                `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=512`,
                { signal: AbortSignal.timeout(2500) },
            )
            if (res.ok) return Buffer.from(await res.arrayBuffer())
        } catch {}
    }
    return readFile(
        path.join(process.cwd(), "public/assets/avatar/fallback.png"),
    )
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const pagePath = searchParams.get("path")?.trim() || "/"
    const isHome = pagePath === "/"
    const title = searchParams.get("title")?.trim() || "thororen"
    const description = excerpt(
        searchParams.get("description")?.trim() || bio,
        165,
    )

    const avatar = await loadAvatar()

    return renderOgCard(
        <div
            style={{ flex: 1, display: "flex", alignItems: "center", gap: 56 }}
        >
            <img
                src={`data:image/png;base64,${avatar.toString("base64")}`}
                alt=""
                width={264}
                height={264}
                style={{ borderRadius: 999 }}
            />

            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                }}
            >
                {!isHome && (
                    <div
                        style={{ fontSize: 30, color: "#a3a3a3" }}
                    >{`thororen.com${pagePath}`}</div>
                )}

                <div
                    style={{
                        fontSize: 76,
                        fontWeight: 600,
                        lineHeight: 1.1,
                        letterSpacing: -1.5,
                        color: "#f5f5f5",
                    }}
                >
                    {title}
                </div>

                {isHome && (
                    <div style={{ display: "flex", gap: 12 }}>
                        {information.map(({ text }) => (
                            <div key={text} style={ogTag}>
                                {text}
                            </div>
                        ))}
                    </div>
                )}

                <div
                    style={{
                        fontSize: 32,
                        lineHeight: 1.45,
                        color: "#a3a3a3",
                    }}
                >
                    {description}
                </div>
            </div>
        </div>,
        {
            "Cache-Control":
                "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
        },
    )
}
