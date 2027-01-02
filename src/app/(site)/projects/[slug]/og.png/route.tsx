import { readFile } from "node:fs/promises"
import path from "node:path"
import { projects } from "@/consts"
import { ogTag, renderOgCard } from "@/lib/og"
import { getProject, isActive, yearRange } from "@/lib/projects"
import { excerpt } from "@/lib/text"

export function generateStaticParams() {
    return projects.map(({ slug }) => ({ slug }))
}

async function readIcon(icon?: string) {
    if (!icon) return null
    try {
        const file = await readFile(path.join(process.cwd(), "public", icon))
        return `data:image/png;base64,${file.toString("base64")}`
    } catch {
        return null
    }
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ slug: string }> },
) {
    const project = getProject((await params).slug)
    if (!project) return new Response("Not found", { status: 404 })

    const icon = await readIcon(project.icon)
    const active = isActive(project)

    return renderOgCard(
        <div
            style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 28,
            }}
        >
            <div style={{ fontSize: 30, color: "#a3a3a3" }}>
                {`thororen.com/projects/${project.slug}`}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                {icon && (
                    <img
                        src={icon}
                        alt=""
                        width={96}
                        height={96}
                        style={{ borderRadius: 20, objectFit: "contain" }}
                    />
                )}
                <div
                    style={{
                        flex: 1,
                        fontSize: 76,
                        fontWeight: 600,
                        lineHeight: 1.1,
                        letterSpacing: -1.5,
                        color: "#f5f5f5",
                    }}
                >
                    {project.title}
                </div>
            </div>

            <div style={{ fontSize: 32, lineHeight: 1.45, color: "#a3a3a3" }}>
                {excerpt(project.description, 170)}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
                <div
                    style={{
                        ...ogTag,
                        background: active ? "#153a31" : ogTag.background,
                    }}
                >
                    {active ? "Active" : "Past"}
                </div>
                {[yearRange(project), ...(project.tags ?? []).slice(0, 2)].map(
                    (tag) => (
                        <div key={tag} style={ogTag}>
                            {tag}
                        </div>
                    ),
                )}
            </div>
        </div>,
    )
}
