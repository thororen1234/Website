import { getBadges } from "@/lib/discord-profile"

export const dynamic = "force-dynamic"

export async function GET() {
    const badges = await getBadges()
    if (!badges) {
        return Response.json(
            { error: "Failed to fetch badges" },
            { status: 502 },
        )
    }
    return Response.json(badges)
}
