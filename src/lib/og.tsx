import { readFile } from "fs/promises"
import path from "path"
import { ImageResponse } from "next/og"
import type { ReactNode } from "react"

export const ogTag = {
    padding: "8px 20px",
    borderRadius: 999,
    background: "#27272a",
    fontSize: 24,
    color: "#d4d4d4",
}

export async function renderOgCard(
    card: ReactNode,
    headers?: Record<string, string>,
) {
    const [regular, semibold] = await Promise.all([
        readFile(
            path.join(process.cwd(), "public/assets/fonts/Inter-Regular.woff"),
        ),
        readFile(
            path.join(process.cwd(), "public/assets/fonts/Inter-SemiBold.woff"),
        ),
    ])

    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                padding: 40,
                background: "#09090b",
                fontFamily: "Inter",
            }}
        >
            <div
                style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 64px",
                    borderRadius: 32,
                    border: "2px solid #27272a",
                    background: "#18181b",
                }}
            >
                {card}
            </div>
        </div>,
        {
            width: 1200,
            height: 630,
            fonts: [
                { name: "Inter", data: regular, weight: 400 },
                { name: "Inter", data: semibold, weight: 600 },
            ],
            headers,
        },
    )
}
