"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import ParadiseFooter from "@/components/Paradise/ParadiseFooter"
import ParadiseHeader from "@/components/Paradise/ParadiseHeader"
import ParadiseHome from "@/components/Paradise/ParadiseHome"

export default function ParadiseShell({ children }: { children: ReactNode }) {
    if (usePathname() === "/") {
        return (
            <div className="skin">
                <ParadiseHome />
            </div>
        )
    }

    return (
        <div className="skin flex min-h-dvh flex-col">
            <ParadiseHeader />
            <main className="skin-page flex flex-1 flex-col gap-12 px-5 pt-10 sm:px-10">
                {children}
            </main>
            <ParadiseFooter />
        </div>
    )
}
