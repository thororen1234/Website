import { friends } from "@/consts"

interface Props {
    className?: string
    itemClassName?: string
}

export default function FriendButtons({
    className = "flex flex-wrap gap-3",
    itemClassName,
}: Props) {
    return (
        <div className={className}>
            {friends.map((friend) => (
                <a
                    key={friend.id}
                    href={friend.url}
                    title={friend.name}
                    target="_blank"
                    rel="noreferrer"
                    className={itemClassName}
                >
                    <img
                        src={friend.button}
                        alt={friend.alt}
                        width={88}
                        height={31}
                        draggable={false}
                        className="[image-rendering:pixelated]"
                    />
                </a>
            ))}
        </div>
    )
}
