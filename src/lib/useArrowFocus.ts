import { useEffect, useRef } from "react"

export function useArrowFocus<T extends HTMLElement>() {
    const ref = useRef<T>(null)

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
            if (!step || event.altKey || event.ctrlKey || event.metaKey) return
            if (window.scrollY > window.innerHeight / 2) return

            const links = [...ref.current!.querySelectorAll("a")]
            const current = links.findIndex(
                (link) => link === document.activeElement,
            )
            const next =
                current === -1 && step === -1
                    ? links.length - 1
                    : (current + step + links.length) % links.length
            links[next].focus()
        }
        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [])

    return ref
}
