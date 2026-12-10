import { RectangleHorizontal } from "lucide-react"
import { siteUrl } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import Box from "@/components/Base/Box"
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
    { label: "Shuba", file: "thororen-duck" },
    { label: "Shuba mini", file: "thororen-duck-name" },
    { label: "Oozora", file: "thororen-duck-sky" },
    { label: "Shiggy", file: "thororen-shiggy" },
    { label: "Viggy", file: "thororen-viggy" },
    { label: "Sticker bomb", file: "thororen-bomb", formats: ["png"] },
    { label: "Sticker bomb 2", file: "thororen-bomb2", formats: ["png"] },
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
                        <img
                            src={`/assets/88x31/${file}.${formats[0]}`}
                            alt={label}
                            width={88}
                            height={31}
                            draggable={false}
                            className="my-2 h-[62px] w-[176px] select-none [image-rendering:pixelated]"
                        />
                        <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                            {label}
                        </span>
                        <div className="flex gap-2">
                            {formats.map((ext) => (
                                <CopyButton
                                    key={ext}
                                    label={ext.toUpperCase()}
                                    text={`<a href="${siteUrl}" title="thororen" rel="nofollow"><img src="${siteUrl}/assets/88x31/${file}.${ext}" alt="thororen" width="88" height="31" /></a>`}
                                />
                            ))}
                        </div>
                    </Box>
                ))}
            </div>
        </ToolPage>
    )
}
