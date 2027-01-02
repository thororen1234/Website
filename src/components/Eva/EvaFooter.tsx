export default function EvaFooter() {
    return (
        <footer className="flex flex-wrap items-end justify-between gap-x-8 gap-y-10 px-5 pt-32 pb-8 sm:px-10 sm:pb-10">
            <p className="text-sm text-white/60">
                © {new Date().getFullYear()} thororen. Made with 💗 from
                thororen and{" "}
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
            <p
                lang="ja"
                title="To be continued"
                className="eva-title eva-mincho ml-auto text-6xl leading-none sm:text-8xl"
            >
                つづく
            </p>
        </footer>
    )
}
