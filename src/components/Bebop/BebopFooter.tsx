import Stars from "@/components/Bebop/Stars"
import Credit from "@/components/Layout/Credit"

export default function BebopFooter() {
    return (
        <footer className="relative mt-16 flex h-[60svh] min-h-80 flex-col justify-end gap-6 overflow-hidden bg-[#08070a] p-4 sm:p-8">
            <Stars />
            <div className="bebop-drift absolute inset-0">
                <img
                    src="/assets/bebop/ship.webp"
                    alt=""
                    draggable={false}
                    className="absolute top-[28%] left-1/2 w-24 select-none sm:w-36"
                />
            </div>
            <p className="bebop-cowboy relative text-right text-3xl text-white sm:text-5xl">
                SEE YOU SPACE COWBOY...
            </p>
            <div className="relative">
                <Credit />
            </div>
        </footer>
    )
}
