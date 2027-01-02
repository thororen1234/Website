import { useEffect, useRef, useState } from "react"

export function useReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                setOpen(true)
                observer.disconnect()
            },
            { rootMargin: "0px 0px -45% 0px" },
        )
        observer.observe(ref.current!)
        return () => observer.disconnect()
    }, [])

    return { ref, open }
}
