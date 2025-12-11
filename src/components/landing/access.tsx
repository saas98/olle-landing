import { AccessButton } from "./buttons";

export default function Access () {
    return (
        <div className="w-full">
            <div className="max-w-[1320px] mx-auto sm:border-x border-(--border) not-sm:px-6 flex flex-col py-6 sm:py-14 items-center sm:gap-11">
                <div className="flex flex-col gap-3 items-center">
                    <h2 className="text-4xl sm:text-[40px] font-bold text-center">EARLY ACCESS</h2>
                    <p className="text-xl sm:text-2xl font-semibold text-[#9BA2AF] text-center">WE ARE OPENING OLLE TO A SMALL GROUP OF COLLECTORS</p>
                </div>
                <div className="flex flex-col items-center pt-6 sm:pt-0 gap-6 sm:gap-11">
                    <p className="text-center text-xl sm:text-2xl">Olle identifies your cars from a photo, organises your collection, and shows you opportunities that match what you want next. Instead of juggling spreadsheets, chats and listings, you get a single, clear view of your world as a collector.</p>
                    <div className="w-full max-w-xl flex flex-col gap-4 sm:gap-6">
                        <input className="border border-(--border) bg-white p-3 rounded-lg placeholder:text-xl" placeholder="Input your email address here"/>
                        <AccessButton className="sm:w-full"/>
                    </div>
                </div>
            </div>
        </div>
    )
}