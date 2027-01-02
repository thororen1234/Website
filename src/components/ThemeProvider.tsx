"use client"

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react"
import type { SiteSkin, Theme } from "@/types"
import {
    getSkin,
    getTheme,
    isSiteSkin,
    setSkin as applySkin,
    setTheme as applyTheme,
} from "@/utils/theme"

interface ThemeContextValue {
    theme: Theme
    skin: SiteSkin
    hydrated: boolean
    setTheme: (theme: Theme) => void
    setSkin: (skin: SiteSkin) => void
    selectBaseTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>("dark")
    const [skin, setSkinState] = useState<SiteSkin>("default")
    const [hydrated, setHydrated] = useState(false)

    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const querySkin = params.get("theme")
        if (isSiteSkin(querySkin)) {
            applySkin(querySkin)
        }

        const sync = () => {
            setThemeState(getTheme())
            setSkinState(getSkin())
        }

        sync()
        setHydrated(true)

        window.addEventListener("site-theme-change", sync)
        window.addEventListener("storage", sync)
        return () => {
            window.removeEventListener("site-theme-change", sync)
            window.removeEventListener("storage", sync)
        }
    }, [])

    const handleSetTheme = useCallback((next: Theme) => {
        applyTheme(next)
        setThemeState(next)
    }, [])

    const handleSetSkin = useCallback((next: SiteSkin) => {
        applySkin(next)
        setSkinState(next)
    }, [])

    const selectBaseTheme = useCallback((next: Theme) => {
        applyTheme(next)
        applySkin("default")
        setThemeState(next)
        setSkinState("default")
    }, [])

    return (
        <ThemeContext.Provider
            value={{
                theme,
                skin,
                hydrated,
                setTheme: handleSetTheme,
                setSkin: handleSetSkin,
                selectBaseTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    )
}

export function useSiteTheme() {
    const ctx = useContext(ThemeContext)
    if (!ctx) {
        return {
            theme: "dark" as Theme,
            skin: "default" as SiteSkin,
            hydrated: false,
            setTheme: () => {},
            setSkin: () => {},
            selectBaseTheme: () => {},
        }
    }
    return ctx
}
