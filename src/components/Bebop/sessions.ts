import { navLinks } from "@/consts"

const panels: Record<
    string,
    { color: string; art: string; position: string; banner?: string }
> = {
    "/projects": { color: "#e9e21f", art: "jet", position: "31% 50%" },
    "/now": {
        color: "#b873ee",
        art: "spike",
        position: "42% 50%",
        banner: "smoke",
    },
    "/discord": { color: "#f04fc4", art: "ed", position: "50% 50%" },
    "/fortnite": {
        color: "#ff4560",
        art: "guns",
        position: "27% 50%",
        banner: "faye-dance",
    },
    "/misc": { color: "#1fd1b0", art: "shoes", position: "64% 50%" },
}

export const sessions = navLinks
    .filter(({ href }) => panels[href])
    .map(({ text, href }) => {
        const { art, banner = art, color, position } = panels[href]
        return {
            text,
            href,
            color,
            position,
            image: `/assets/bebop/${art}.svg`,
            banner: `/assets/bebop/${banner}.svg`,
        }
    })
