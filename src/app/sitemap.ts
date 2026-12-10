import type { MetadataRoute } from "next"
import { projects, siteUrl } from "@/consts"

const pages = [
    "",
    "/projects",
    "/now",
    "/discord",
    "/discord/modules",
    "/discord/color",
    "/discord/bot-invite",
    "/discord/snowflake",
    "/discord/timestamp",
    "/discord/markdown",
    "/fortnite",
    "/fortnite/shop",
    "/misc",
    "/misc/dev-tools",
    "/misc/minecraft-formatting",
    "/misc/meshos",
    "/misc/88x31",
    "/beycord",
]

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
        ...projects.map(({ slug }) => ({
            url: `${siteUrl}/projects/${slug}`,
        })),
    ]
}
