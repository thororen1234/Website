export default function Boxed({
    text,
    className = "",
}: {
    text: string
    className?: string
}) {
    return (
        <span className={`bebop-boxed ${className}`}>
            <span className="sr-only">{text}</span>
            {text.split(" ").map((word, index) => (
                <span key={index} aria-hidden>
                    {[...word].map((letter, position) => (
                        <span key={position}>{letter}</span>
                    ))}
                </span>
            ))}
        </span>
    )
}
