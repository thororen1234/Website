"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import EvaFooter from "@/components/Eva/EvaFooter"
import EvaHeader from "@/components/Eva/EvaHeader"
import EvaHome from "@/components/Eva/EvaHome"
import SkinIntro from "@/components/Layout/SkinIntro"

export default function EvaShell({ children }: { children: ReactNode }) {
    if (usePathname() === "/") {
        return (
            <div className="skin">
                <SkinIntro
                    name="eva"
                    className="eva-title eva-mincho flex items-center justify-center text-[min(9vw,5rem)]"
                >
                    <span lang="ja">
                        時に、西暦{new Date().getFullYear()}年
                    </span>
                </SkinIntro>
                <EvaHome />
            </div>
        )
    }

    return (
        <div className="skin flex min-h-dvh flex-col">
            <EvaHeader />
            <main className="skin-page flex flex-1 flex-col gap-14 px-5 pt-12 sm:px-10">
                {children}
            </main>
            <EvaFooter />
        </div>
    )
}
