import { ShoppingBag } from "lucide-react"
import Link from "next/link"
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

export default async function FortniteShop({
    searchParams,
}: {
    searchParams: Promise<{ tab?: string }>
}) {
    const [shop, { tab }] = await Promise.all([getFortniteShop(), searchParams])
    const reset = new Date()
    reset.setUTCHours(24, 0, 0, 0)

    const active = shop?.sections.find((s) => s.name === tab)
    const tabs = shop
        ? [
              {
                  name: "All",
                  href: "/fortnite/shop",
                  count: shop.sections.reduce((n, s) => n + s.items.length, 0),
                  active: !active,
              },
              ...shop.sections.map((s) => ({
                  name: s.name,
                  href: `/fortnite/shop?tab=${encodeURIComponent(s.name)}`,
                  count: s.items.length,
                  active: s === active,
              })),
          ]
        : []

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

            {shop && (
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    <nav className="flex gap-1 overflow-x-auto max-lg:-mx-3 max-lg:px-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:w-52 lg:shrink-0 lg:flex-col lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {tabs.map(({ name, href, count, active }) => (
                            <Link
                                key={name}
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                                    active
                                        ? "bg-zinc-200 text-neutral-900 dark:bg-zinc-800 dark:text-neutral-100"
                                        : "text-neutral-600 hover:bg-zinc-200 dark:text-neutral-400 dark:hover:bg-zinc-800"
                                }`}
                            >
                                <span className="truncate">{name}</span>
                                <span className="ml-auto text-xs text-neutral-500 tabular-nums">
                                    {count}
                                </span>
                            </Link>
                        ))}
                    </nav>

                    <div className="flex min-w-0 flex-1 flex-col gap-8">
                        {(active ? [active] : shop.sections).map((section) => (
                            <section
                                key={section.name}
                                className="flex flex-col gap-3"
                            >
                                <h2 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                                    {section.name}
                                </h2>

                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                                    {section.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex flex-col overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
                                        >
                                            <div
                                                className="relative grid aspect-square"
                                                style={{
                                                    background:
                                                        item.colors.length > 1
                                                            ? `linear-gradient(to bottom, ${item.colors.join(", ")})`
                                                            : item.colors[0],
                                                    gridTemplateColumns: `repeat(${item.images.length > 4 ? 3 : item.images.length > 1 ? 2 : 1}, minmax(0, 1fr))`,
                                                    gridTemplateRows: `repeat(${Math.ceil(item.images.length / (item.images.length > 4 ? 3 : item.images.length > 1 ? 2 : 1)) || 1}, minmax(0, 1fr))`,
                                                }}
                                            >
                                                {item.images.map((image) => (
                                                    <img
                                                        key={image}
                                                        src={image}
                                                        alt=""
                                                        loading="lazy"
                                                        className={`size-full min-h-0 min-w-0 ${item.images.length > 1 ? "object-contain" : "object-cover"}`}
                                                    />
                                                ))}
                                                {item.bundle && (
                                                    <span className="absolute top-2 left-2 rounded-md bg-black/60 px-1.5 py-0.5 text-xs font-medium text-white">
                                                        Bundle
                                                    </span>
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
                                                    {item.price.toLocaleString(
                                                        "en",
                                                    )}
                                                    {item.regularPrice >
                                                        item.price && (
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
                    </div>
                </div>
            )}
        </>
    )
}
