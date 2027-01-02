import Link from "next/link"
import type { CSSProperties } from "react"
import Boxed from "@/components/Bebop/Boxed"
import { projects } from "@/consts"
import { isActive, yearRange } from "@/lib/projects"

const colors = ["#e5dd1a", "#d8142b", "#3b93d3", "#10b89e", "#f2581f"]

export default function ProjectWall() {
    return (
        <section className="flex flex-wrap gap-x-3 gap-y-12 px-4 sm:px-8">
            {projects.filter(isActive).map((project, index) => {
                const words = [
                    project.description,
                    ...(project.details ?? []),
                    ...(project.tasks ?? []),
                ]
                    .join(" ")
                    .split(" ")
                const line = (start: number) =>
                    Array.from(
                        { length: 30 },
                        (_, step) => words[(start + step) % words.length],
                    ).join(" ")

                return (
                    <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        style={
                            {
                                "--panel": colors[index % colors.length],
                            } as CSSProperties
                        }
                        className="group min-w-0 grow basis-full outline-none md:basis-[36rem]"
                    >
                        <span className="bebop-wall bebop-slab @container relative flex h-72 flex-col justify-center overflow-hidden sm:h-96">
                            {[0, 5, 11].map((start) => (
                                <span key={start} aria-hidden>
                                    {line(start)}
                                </span>
                            ))}
                            <h3
                                style={{
                                    fontSize: `min(${104 / project.title.length}cqw, 10rem)`,
                                }}
                                className="bebop-rough px-[3cqw] leading-none uppercase"
                            >
                                {project.title}
                            </h3>
                            {[17, 23, 30].map((start) => (
                                <span key={start} aria-hidden>
                                    {line(start)}
                                </span>
                            ))}
                        </span>
                        <span className="mt-3 flex flex-wrap items-start gap-x-6 gap-y-2">
                            <span className="text-lg text-(--panel)">
                                <Boxed text={yearRange(project)} />
                            </span>
                            <span className="min-w-0 flex-1 basis-72 text-white/80">
                                {project.description}
                            </span>
                        </span>
                    </Link>
                )
            })}
        </section>
    )
}
