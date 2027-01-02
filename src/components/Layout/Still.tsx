import type { ComponentProps } from "react"

export default function Still({
    src,
    className = "",
    ...props
}: ComponentProps<"img">) {
    return (
        <img
            src={`${src}.webp`}
            srcSet={`${src}-sm.webp 1280w, ${src}.webp 2560w`}
            sizes="100vw"
            alt=""
            draggable={false}
            className={`select-none ${className}`}
            {...props}
        />
    )
}
