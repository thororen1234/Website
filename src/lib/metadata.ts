import type { Metadata } from "next"

interface Options {
    title: string
    description: string
    path?: string
    image?: string
}

function defaultOgImage({ title, description, path }: Options) {
    if (!path || path === "/") return "/og.png"

    const params = new URLSearchParams({
        title,
        description,
        path,
    })
    return `/og.png?${params.toString()}`
}

export function createMetadata(options: Options): Metadata {
    const { title, description, path } = options
    const imageUrl = options.image ?? defaultOgImage(options)
    const image = { url: imageUrl, width: 1200, height: 630, alt: title }

    return {
        title,
        description,
        other: { title },
        openGraph: {
            type: "website",
            url: path,
            title,
            description,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    }
}
