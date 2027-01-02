import { navLinks } from "@/consts"

const numerals = ["壱", "弐", "参", "四", "伍", "六"]

const cards: Record<
    string,
    { kanji: string; still: string; position?: string }
> = {
    "/projects": {
        kanji: "計画",
        still: "/assets/eva/projects",
        position: "50% 45%",
    },
    "/now": { kanji: "現在", still: "/assets/eva/now" },
    "/discord": {
        kanji: "通信",
        still: "/assets/eva/discord",
        position: "50% 25%",
    },
    "/fortnite": {
        kanji: "戦闘",
        still: "/assets/eva/fortnite",
        position: "50% 12%",
    },
    "/misc": { kanji: "雑録", still: "/assets/eva/misc" },
}

export const episodes = navLinks.flatMap(({ text, href }, index) =>
    cards[href]
        ? [
              {
                  text,
                  href,
                  number: index + 1,
                  title: `第${numerals[index]}話`,
                  ...cards[href],
              },
          ]
        : [],
)

export type Episode = (typeof episodes)[number]
