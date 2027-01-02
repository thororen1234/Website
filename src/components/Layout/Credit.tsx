export default function Credit() {
    return (
        <p className="text-sm text-white/60">
            © {new Date().getFullYear()} thororen. Made with 💗 from thororen
            and{" "}
            <a
                href="https://naibuu.dev/"
                target="_blank"
                rel="noreferrer"
                className="underline"
            >
                Naibuu
            </a>
            .
        </p>
    )
}
