import Image from "next/image";
import { AccessButton, LoginButton } from "./buttons";


export default function Hero () {
    return (
        <div id="hero" className="w-full border-b border-(--border)">
            <div className="max-w-[1320px] mx-auto sm:border-x border-(--border) not-sm:px-6">
                <div className="flex flex-col items-center py-6 sm:py-14 gap-6 sm:gap-10">
                    <h1 className="font-bold text-4xl sm:text-6xl text-center">{`FIND CARS YOU DON’T FIND!`}</h1>
                    <p className="text-xl sm:text-2xl text-center">
                        A private, invitation-only platform for collectors.
                        <br />
                        Built for people who prefer clarity, discretion and access over noise and public listings.
                    </p>
                </div>
                <div className="w-full rounded-2xl p-2 sm:p-6 border border-(--border)">
                    <Image src={'/hero.png'} alt="Hero" width={1272} height={618} className="w-full aspect-[1.5] sm:aspect-[2] rounded-xl object-cover"/>
                </div>
                <div className="w-full flex flex-col items-center py-6 sm:py-14 gap-6 sm:gap-10">
                    <div className="flex flex-col gap-4 max-w-2xl">
                        <h2 className="font-bold text-2xl text-center">PRIVATE BETA FOR SERIOUS COLLECTORS</h2>
                        <p className="text-xl sm:text-2xl text-center">No public listings. No auctions. Just quietly surfaced opportunities</p>
                    </div>
                    <div className="w-full flex flex-col items-center gap-4">
                        <AccessButton />
                        <LoginButton className="sm:hidden"/>
                    </div>
                </div>
            </div>
        </div>
    )
}