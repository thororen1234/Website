import { RectangleHorizontal } from "lucide-react"
import { siteUrl } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import Box from "@/components/Base/Box"
import ButtonPreview from "@/components/Tools/ButtonPreview"
import CopyButton from "@/components/Tools/CopyButton"
import ToolPage from "@/components/Tools/ToolPage"

export const metadata = createMetadata({
    title: "88x31",
    description: "My 88x31 button, ready to put on your site.",
    path: "/misc/88x31",
})

const buttons = [
    { label: "Rose", file: "thororen" },
    { label: "Rose mini", file: "thororen-name" },
    { label: "Rose ticker", file: "thororen-ticker" },
    { label: "Shuba", file: "thororen-duck" },
    { label: "Shuba mini", file: "thororen-duck-name" },
    { label: "Oozora", file: "thororen-duck-sky" },
    { label: "Shiggy", file: "thororen-shiggy" },
    { label: "Viggy", file: "thororen-viggy" },
    { label: "Giggly", file: "thororen-giggly" },
    { label: "Giggly hehe", file: "thororen-giggly-hehe" },
    { label: "Nyan giggly", file: "thororen-nyan-giggly" },
    { label: "Nyan shiggy", file: "thororen-nyan-shiggy" },
    { label: "Nyan viggy", file: "thororen-nyan-viggy" },
    { label: "Giggly shine", file: "thororen-giggly-shine" },
    { label: "Giggly typing", file: "thororen-giggly-typing" },
    { label: "Giggly crab", file: "thororen-giggly-crab" },
    { label: "Giggly FNAF", file: "thororen-giggly-fnaf" },
    { label: "Giggly Spotify", file: "thororen-giggly-spotify" },
    { label: "Giggly YouTube", file: "thororen-giggly-youtube" },
    { label: "Giggly Twitch", file: "thororen-giggly-twitch" },
    { label: "Equicord", file: "thororen-equicord" },
    { label: "Equicord spin", file: "thororen-equicord-spin" },
    { label: "Equicord draw", file: "thororen-equicord-draw" },
    { label: "Equicord fork", file: "thororen-equicord-fork" },
    { label: "Equicord toggle", file: "thororen-equicord-toggle" },
    { label: "Equicord dark", file: "thororen-equicord-dark" },
    { label: "Equicord terminal", file: "thororen-equicord-terminal" },
    { label: "Equicord crab dark", file: "thororen-equicord-crab-dark" },
    { label: "Equicord crab light", file: "thororen-equicord-crab-light" },
    { label: "Equicord giggly", file: "thororen-equicord-giggly" },
    { label: "Equicord ticker", file: "thororen-equicord-ticker" },
    { label: "Vencord", file: "thororen-vencord" },
    { label: "Vencord zigzag", file: "thororen-vencord-zigzag" },
    { label: "Vencord toggle", file: "thororen-vencord-toggle" },
    { label: "Vencord dark", file: "thororen-vencord-dark" },
    { label: "Vencord ticker", file: "thororen-vencord-ticker" },
    { label: "Heartbeat", file: "thororen-heartbeat" },
    { label: "Minecraft", file: "thororen-minecraft" },
    { label: "Mining", file: "thororen-mining" },
    { label: "FNAF", file: "thororen-fnaf" },
    { label: "JARVIS", file: "thororen-jarvis" },
    { label: "Tony Stark", file: "thororen-stark" },
    { label: "I am Iron Man", file: "thororen-iamironman" },
    { label: "Jarvis, more alcohol", file: "thororen-alcohol" },
    { label: "Chrome", file: "thororen-chrome" },
    { label: "Firefox", file: "thororen-firefox" },
    { label: "Edge", file: "thororen-edge" },
    { label: "Opera", file: "thororen-opera" },
    { label: "Brave", file: "thororen-brave" },
    { label: "Helium", file: "thororen-helium" },
    { label: "Claude", file: "thororen-claude" },
    { label: "Codex", file: "thororen-codex" },
    { label: "Gemini", file: "thororen-gemini" },
    { label: "Gemini bard", file: "thororen-gemini-bard" },
    { label: "Grok", file: "thororen-grok" },
    { label: "Discord", file: "thororen-discord" },
    { label: "Discord Phoenix", file: "thororen-phoenix" },
    { label: "Spotify", file: "thororen-spotify" },
    { label: "YouTube", file: "thororen-youtube" },
    { label: "Twitch", file: "thororen-twitch" },
    { label: "Telegram", file: "thororen-telegram" },
    { label: "Sticker bomb", file: "thororen-bomb", formats: ["png"] },
    { label: "Sticker bomb 2", file: "thororen-bomb2", formats: ["png"] },
    {
        label: "Sticker bomb giggly",
        file: "thororen-bomb-giggly",
        formats: ["png"],
    },
    {
        label: "Sticker bomb shiggy",
        file: "thororen-bomb-shiggy",
        formats: ["png"],
    },
    {
        label: "Sticker bomb viggy",
        file: "thororen-bomb-viggy",
        formats: ["png"],
    },
]

export default function ButtonPage() {
    return (
        <ToolPage icon={RectangleHorizontal} title="88x31" slug="88x31">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-4">
                {buttons.map(({ label, file, formats = ["gif", "png"] }) => (
                    <Box
                        key={file}
                        compact
                        className="flex flex-col items-center gap-3"
                    >
                        <ButtonPreview
                            file={file}
                            label={label}
                            formats={formats}
                        />
                        <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                            {label}
                        </span>
                        <div className="flex gap-2">
                            {formats.map((ext) => (
                                <CopyButton
                                    key={ext}
                                    label={ext.toUpperCase()}
                                    text={`<a href="${siteUrl}" rel="nofollow" style="width: 88px; height: 31px;"><img src="${siteUrl}/assets/88x31/${file}.${ext}" style="image-rendering: pixelated; width: 88px; height: 31px;" /></a>`}
                                />
                            ))}
                        </div>
                    </Box>
                ))}
            </div>
        </ToolPage>
    )
}
