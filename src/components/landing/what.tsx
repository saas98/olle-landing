import Image from "next/image";
import { AccessButton, LoginButton } from "./buttons";


export default function What () {

    return (
        <div id="what" className="w-full border-b border-(--border)">
            <div className="max-w-[1320px] mx-auto sm:border-x border-(--border) not-sm:px-6">
                <div className="flex flex-col items-center py-6 sm:py-14 gap-6 sm:gap-10">
                    <div className="flex flex-col gap-3 items-center">
                        <h2 className="text-4xl sm:text-[40px] font-bold text-center">WHAT OLLE DOES;</h2>
                        <p className="text-xl sm:text-2xl font-semibold text-[#9BA2AF] text-center">A CALMER, MORE INTELLIGENT WAY TO COLLECT</p>
                    </div>
                    <p className="text-xl sm:text-2xl text-center">Olle identifies your cars from a photo, organises your collection, and shows you opportunities that match what you want next.Instead of juggling spreadsheets, chats and listings, you get a single, clear view of your world as a collector.</p>
                    <div className="h-20 border-l border-(--border) not-sm:hidden"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 border rounded-2xl border-(--border) p-2 sm:p-6 gap-2 sm:gap-6 bg-white">
                    <div className="flex flex-col not-sm:items-center p-4 sm:p-6 gap-4 sm:gap-6 border border-gray-200 bg-gray-100 rounded-xl">
                        <Image src={'/identify.png'} alt="Identify" width={120} height={120} className="size-[120px]"/>
                        <p className="text-2xl not-sm:text-center">Identify your cars automatically from a photo</p>
                    </div>
                    <div className="flex flex-col not-sm:items-center p-4 sm:p-6 gap-4 sm:gap-6 border border-gray-200 bg-gray-100 rounded-xl">
                        <Image src={'/keep.png'} alt="Keep" width={120} height={120} className="size-[120px]"/>
                        <p className="text-2xl not-sm:text-center">Keep your collection structured and up to date</p>
                    </div>
                    <div className="flex flex-col not-sm:items-center p-4 sm:p-6 gap-4 sm:gap-6 border border-gray-200 bg-gray-100 rounded-xl">
                        <Image src={'/see.png'} alt="See" width={120} height={120} className="size-[120px]"/>
                        <p className="text-2xl not-sm:text-center">See opportunities aligned with your taste, not the whole market</p>
                    </div>
                </div>
                <div className="flex flex-col w-full sm:hidden py-6 gap-4">
                    <AccessButton />
                    <LoginButton />
                </div>
            </div>
        </div>
    )
}