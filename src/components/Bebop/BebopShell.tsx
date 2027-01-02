"use client"

import { usePathname } from "next/navigation"
import type { CSSProperties, ReactNode } from "react"
import BebopFooter from "@/components/Bebop/BebopFooter"
import BebopHeader from "@/components/Bebop/BebopHeader"
import BebopHome from "@/components/Bebop/BebopHome"
import SkinIntro from "@/components/Layout/SkinIntro"

const lines = [
    ["x", "4%", "50%"],
    ["x", "96%", "39%"],
    ["x", "60%", "85%"],
    ["y", "0%", "62%"],
    ["y", "98%", "20%"],
]

export default function BebopShell({ children }: { children: ReactNode }) {
    if (usePathname() === "/") {
        return (
            <div className="skin">
                <SkinIntro name="bebop">
                    {lines.map(([axis, from, to]) => (
                        <span
                            key={from}
                            className={`bebop-line bebop-line-${axis}`}
                            style={
                                { "--from": from, "--to": to } as CSSProperties
                            }
                        />
                    ))}
                </SkinIntro>
                <BebopHome />
            </div>
        )
    }

    return (
        <div className="skin flex min-h-dvh flex-col">
            <BebopHeader />
            <main className="skin-page flex flex-1 flex-col gap-12 px-4 pt-10 sm:px-8">
                {children}
            </main>
            <BebopFooter />
        </div>
    )
}
