import { bio, projects } from "@/consts"
import { isActive } from "@/lib/projects"

const words = [
    bio,
    ...projects
        .filter(isActive)
        .flatMap(({ description, details = [] }) => [description, ...details]),
]
    .join(" ")
    .split(" ")

const line = (start: number) =>
    Array.from(
        { length: 46 },
        (_, step) => words[(start + step) % words.length],
    ).join(" ")

export default function TypeWall() {
    return (
        <div aria-hidden className="bebop-type bebop-slab">
            {[0, 46, 92].map((start) => (
                <div key={start}>
                    <span>{line(start)}</span>
                    <span>{line(start + 9)}</span>
                    <span>{line(start + 17)}</span>
                    <strong className="bebop-rough">
                        THOROREN THOROREN THOROREN
                    </strong>
                    <span>{line(start + 28)}</span>
                    <span>{line(start + 35)}</span>
                </div>
            ))}
        </div>
    )
}
