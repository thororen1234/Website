"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import EvaFooter from "@/components/Eva/EvaFooter"
import EvaHeader from "@/components/Eva/EvaHeader"
import EvaHome from "@/components/Eva/EvaHome"
import EvaIntro from "@/components/Eva/EvaIntro"
import Footer from "@/components/Layout/Footer"
import Header from "@/components/Layout/Header"
import { useSiteTheme } from "@/components/ThemeProvider"

export default function SiteShell({ children }: { children: ReactNode }) {
    const { skin, hydrated } = useSiteTheme()
    const pathname = usePathname()

    if (hydrated && skin === "eva-01") {
        if (pathname === "/") {
            return (
                <div className="eva">
                    <EvaIntro />
                    <EvaHome />
                </div>
            )
        }

        return (
            <div className="eva flex min-h-dvh flex-col">
                <EvaHeader />
                <main className="eva-page flex flex-1 flex-col gap-14 px-5 pt-12 sm:px-10">
                    {children}
                </main>
                <EvaFooter />
            </div>
        )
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
