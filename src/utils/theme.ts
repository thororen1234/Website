import type { SiteSkin, Theme } from "@/types"

export function isSiteSkin(value: string | null): value is SiteSkin {
    return value === "default" || value === "eva-01"
}

export function getTheme(): Theme {
    if (typeof window === "undefined") return "dark"
    const stored = localStorage.getItem("theme") as Theme | null

    if (stored === "light" || stored === "dark") {
        return stored
    }

    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches
    const defaultTheme: Theme = systemPrefersDark ? "dark" : "light"

    localStorage.setItem("theme", defaultTheme)
    return defaultTheme
}

export function setTheme(theme: Theme): Theme {
    localStorage.setItem("theme", theme)
    document.documentElement.setAttribute("data-theme", theme)
    window.dispatchEvent(new CustomEvent("site-theme-change"))
    return theme
}

export function getSkin(): SiteSkin {
    if (typeof window === "undefined") return "default"
    const attr = document.documentElement.getAttribute("data-skin")
    if (isSiteSkin(attr)) return attr

    const stored = localStorage.getItem("site-skin")
    if (isSiteSkin(stored)) return stored

    return "default"
}

export function setSkin(skin: SiteSkin): SiteSkin {
    localStorage.setItem("site-skin", skin)
    document.documentElement.setAttribute("data-skin", skin)
    document.documentElement.setAttribute(
        "data-theme",
        skin === "eva-01" ? "dark" : getTheme(),
    )
    window.dispatchEvent(new CustomEvent("site-theme-change"))
    return skin
}
