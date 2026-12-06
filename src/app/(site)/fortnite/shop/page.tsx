import { ShoppingBag } from "lucide-react"
import { createMetadata } from "@/lib/metadata"
import { getFortniteShop } from "@/lib/fortnite"
import { formatDuration } from "@/lib/text"
import Box from "@/components/Base/Box"
import Section from "@/components/Base/Section"
import DiscordEmbed from "@/components/Layout/DiscordEmbed"

export const dynamic = "force-dynamic"

export const metadata = createMetadata({
    title: "Fortnite Item Shop",
    description: "Today's Fortnite item shop with prices.",
    path: "/fortnite/shop",
})

export default async function FortniteShop() {
    const shop = await getFortniteShop()
    const reset = new Date()
    reset.setUTCHours(24, 0, 0, 0)

    return (
        <>
            <DiscordEmbed page="fortnite-shop" />

            <Section
                icon={ShoppingBag}
                title="Item shop"
                action={`Resets in ${formatDuration((reset.getTime() - Date.now()) / 1000)}`}
            >
                {!shop && (
                    <Box compact className="text-sm text-neutral-500">
                        Couldn't load the item shop.
                    </Box>
                )}
            </Section>

            {shop?.sections.map((section) => (
                <section key={section.name} className="flex flex-col gap-3">
                    <h2 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {section.name}
                    </h2>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
                        {section.items.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
                            >
                                <div
                                    className="aspect-square"
                                    style={{
                                        background:
                                            item.colors.length > 1
                                                ? `linear-gradient(to bottom, ${item.colors.join(", ")})`
                                                : item.colors[0],
                                    }}
                                >
                                    {item.image && (
                                        <img
                                            src={item.image}
                                            alt=""
                                            loading="lazy"
                                            className="size-full object-cover"
                                        />
                                    )}
                                </div>

                                <div className="flex flex-col gap-1 px-3 py-2">
                                    <span className="truncate text-sm font-medium text-neutral-800 dark:text-neutral-200">
                                        {item.name}
                                    </span>
                                    <span className="flex items-center gap-1 text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
                                        {shop.vbuckIcon && (
                                            <img
                                                src={shop.vbuckIcon}
                                                alt="V-Bucks"
                                                width={16}
                                                height={16}
                                                className="size-4"
                                            />
                                        )}
                                        {item.price.toLocaleString("en")}
                                        {item.regularPrice > item.price && (
                                            <s className="text-xs">
                                                {item.regularPrice.toLocaleString(
                                                    "en",
                                                )}
                                            </s>
                                        )}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </>
    )
}
