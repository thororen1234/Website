"use client"

import dynamic from "next/dynamic"
import type { ReactNode } from "react"
import Footer from "@/components/Layout/Footer"
import Header from "@/components/Layout/Header"
import { useSiteTheme } from "@/components/ThemeProvider"

const shells = {
    "eva-01": dynamic(() => import("@/components/Eva/EvaShell")),
    bebop: dynamic(() => import("@/components/Bebop/BebopShell")),
    "hells-paradise": dynamic(
        () => import("@/components/Paradise/ParadiseShell"),
    ),
}

export default function SiteShell({ children }: { children: ReactNode }) {
    const { skin, hydrated } = useSiteTheme()

    if (hydrated && skin !== "default") {
        const Shell = shells[skin]
        return <Shell>{children}</Shell>
    }

    return (
        <div className="default-shell flex min-h-dvh flex-col">
            <Header />
            <main className="flex flex-1 flex-col gap-8 px-3 pt-6">
                {children}
            </main>
            <Footer />
        </div>
    )
}
