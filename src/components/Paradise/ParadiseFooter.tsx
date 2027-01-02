import type { ReactNode } from "react"
import Credit from "@/components/Layout/Credit"
import Still from "@/components/Layout/Still"

export default function ParadiseFooter({ children }: { children?: ReactNode }) {
    return (
        <footer
            className={`relative aspect-video max-h-svh min-h-[38rem] w-full overflow-hidden ${children ? "" : "mt-16"}`}
        >
            <Still
                src="/assets/paradise/flower"
                className={`absolute inset-0 size-full object-cover object-[75%_60%] ${children ? "" : "mask-t-from-60%"}`}
            />
            {children}
            <div className="paradise-shadow absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 p-5 pt-20 sm:p-10 sm:pt-24">
                <Credit />
            </div>
        </footer>
    )
}
