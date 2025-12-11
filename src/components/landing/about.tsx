import Image from "next/image";


export default function About () {

    return (
        <div id="about" className="w-full border-b border-(--border)">
            <div className="max-w-[1320px] mx-auto sm:border-x border-(--border) not-sm:px-6">
                <div className="flex flex-col items-center py-6 sm:py-14 gap-3">
                    <h2 className="text-4xl sm:text-[40px] font-bold text-center">ABOUT OLLE</h2>
                    <p className="text-xl sm:text-2xl font-semibold text-[#9BA2AF] text-center">LEARN MORE ABOUT OLLE</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:border-t border-(--border)">
                    <div className="w-full sm:w-fit rounded-2xl p-2 sm:p-6 border border-(--border)">
                        <Image src={'/callum.png'} alt="Callum" width={430} height={430} className="w-full sm:w-[430px] aspect-square rounded-xl object-cover"/>
                    </div>
                    <div className="py-6 sm:p-8 space-y-6 sm:space-y-11 sm:flex-1">
                        <div className="space-y-2">
                            <h3 className="text-2xl sm:text-3xl font-semibold">Callum Jhonston</h3>
                            <p className="text-[#9BA2AF] text-xl sm:text-2xl">CEO of OLLE</p>
                        </div>
                        <p className="text-xl sm:text-2xl">{`I’ve spent years watching serious collectors fight the same problems—fragmented information, noisy marketplaces, and deals that only happen if you already know the right people. Olle is my answer to that. I wanted a quiet, intelligent layer that respects privacy, understands provenance, and actually helps you make better decisions over time. It starts with cars, but the idea is bigger: build a platform for people who collect with intention, not for spectacle.”`}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}