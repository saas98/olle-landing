import Image from "next/image";


export default function Footer () {
    return (
        <footer className="w-full bg-foreground">
            <div className="max-w-[1320px] mx-auto w-full flex flex-col gap-6 sm:gap-10 p-6 sm:py-14 sm:px-0 sm:border-x border-[#212A38]">
                <div className="flex flex-col sm:flex-row gap-6 justify-between sm:px-14">
                    <div className="flex flex-col not-sm:items-center gap-3">
                        <div className="w-[98px] h-10 bg-white mask-[url(/logo.png)]"></div>
                        <p className="text-white/60 text-xl w-full max-w-sm not-sm:text-center">A private, invitation-only platform for serious car collectors, built for clarity, discretion, and better opportunities.</p>
                    </div>
                    <div className="flex flex-col items-center gap-4 text-white text-xl font-medium not-sm:hidden">
                        <a href="#hero" className="underline">Home</a>
                        <a href="#what" className="underline">What Olle Does</a>
                        <a href="#inside" className="underline">Inside Olle</a>
                        <a href="#about" className="underline">About</a>
                    </div>
                    <div className="flex flex-col not-sm:items-center gap-4 text-white text-xl font-medium">
                        <span>+44 000 000 0000</span>
                        <a href="mailto:support@olleapp.com" className="underline">support@olleapp.com</a>
                    </div>
                </div>
                <div className="grid grid-cols-5 not-sm:hidden">
                    <Image src={'/footer1.png'} alt="Footer1" width={264} height={264} className="aspect-square object-cover"/>
                    <Image src={'/footer2.png'} alt="Footer2" width={264} height={264} className="aspect-square object-cover"/>
                    <Image src={'/footer3.png'} alt="Footer3" width={264} height={264} className="aspect-square object-cover"/>
                    <Image src={'/footer4.png'} alt="Footer4" width={264} height={264} className="aspect-square object-cover"/>
                    <Image src={'/footer5.png'} alt="Footer5" width={264} height={264} className="aspect-square object-cover"/>
                </div>
                <div className="text-xl sm:text-2xl text-white mx-auto">https://olleapp.com</div>
            </div>
        </footer>
    )
}