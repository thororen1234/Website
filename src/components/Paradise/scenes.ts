import type { Effect } from "@/components/Paradise/effects"
import { navLinks } from "@/consts"

const details: Record<
    string,
    { kanji: string; effect: Effect; backdrop?: string }
> = {
    "/projects": { kanji: "計画", effect: "leaf" },
    "/now": {
        kanji: "現在",
        effect: "candle",
        backdrop: "/assets/paradise/candle",
    },
    "/discord": { kanji: "通信", effect: "torch" },
    "/fortnite": { kanji: "戦闘", effect: "embers" },
    "/misc": { kanji: "雑録", effect: "boat" },
}

export const scenes = navLinks
    .filter(({ href }) => details[href])
    .map(({ text, href }) => ({
        text,
        href,
        image: `/assets/paradise${href}`,
        ...details[href],
    }))
