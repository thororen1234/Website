import Still from "@/components/Layout/Still"
import type { Episode } from "@/components/Eva/episodes"

export default function EpisodeCard({ episode }: { episode: Episode }) {
    return (
        <>
            <Still
                src={episode.still}
                style={{ objectPosition: episode.position }}
                className="absolute inset-0 size-full object-cover"
            />
            <div className="eva-shadow absolute inset-0 flex flex-col justify-between p-5 sm:p-10">
                <p lang="ja" className="eva-title eva-mincho leading-none">
                    <span className="mb-[.25em] block text-[clamp(1.5rem,6cqh,4rem)]">
                        {episode.title}
                    </span>
                    <span className="block text-[min(34cqw,36cqh)]">
                        {episode.kanji}
                    </span>
                </p>
                <p className="eva-sans text-right leading-[.95]">
                    <span className="block text-[clamp(1.25rem,5cqh,3rem)]">
                        Episode:{episode.number}
                    </span>
                    <span className="block text-[min(17cqw,18cqh)]">
                        {episode.text}
                    </span>
                </p>
            </div>
        </>
    )
}
