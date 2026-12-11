import { friends } from "@/consts"
import Box from "@/components/Base/Box"

export default function Friends() {
    return (
        <Box compact className="relative flex-1 lg:p-0">
            <div className="scrollbar-none lg:absolute lg:inset-0 lg:overflow-y-auto [&::-webkit-scrollbar]:hidden">
                <div className="flex min-h-full flex-wrap content-center justify-center gap-2 lg:px-5 lg:py-2">
                    {friends.map((friend) => (
                        <a
                            key={friend.id}
                            href={friend.url}
                            title={friend.name}
                            target="_blank"
                            rel="noreferrer"
                            className="transition-transform hover:scale-105"
                        >
                            <img
                                src={friend.button}
                                alt={friend.alt}
                                width={88}
                                height={31}
                                draggable={false}
                                className="block select-none [image-rendering:pixelated]"
                            />
                        </a>
                    ))}
                </div>
            </div>
        </Box>
    )
}
