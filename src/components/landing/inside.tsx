import { AccessButton, LoginButton } from "./buttons";


export default function Inside () {
    return (
        <div id="inside" className="w-full border-b border-(--border)">
            <div className="max-w-[1320px] mx-auto sm:border-x border-(--border) not-sm:px-6">
                <div className="flex flex-col gap-3 py-6 sm:py-14 items-center">
                    <h2 className="text-4xl sm:text-[40px] font-bold text-center">INSIDE OLLE;</h2>
                    <p className="text-xl sm:text-2xl font-semibold text-[#9BA2AF] text-center">EVERYTHING IMPORTANT, NOTHING EXTRA</p>
                </div>
                <div className="flex flex-col items-center gap-6 not-sm:py-6">
                    <h3 className="text-3xl font-semibold">KEY FEATURES</h3>
                    <div className="h-14 border-l border-(--border)"></div>
                    <div className="w-full rounded-2xl border border-(--border) bg-white p-2 sm:p-6 gap-2 sm:gap-6 grid grid-cols-1 sm:grid-cols-3">
                        <div className="p-4 sm:p-6 gap-4 sm:gap-6 flex flex-col bg-gray-100 border border-gray-200 rounded-2xl sm:col-span-2">
                            <h4 className="text-2xl sm:text-3xl font-semibold">COLLECTION</h4>
                            <p className="text-xl sm:text-2xl">A clean, high-level view of what you own, with details exactly where you need them.</p>
                        </div>
                        <div className="p-4 sm:p-6 gap-4 sm:gap-6 flex flex-col bg-gray-100 border border-gray-200 rounded-2xl">
                            <h4 className="text-2xl sm:text-3xl font-semibold">WISHLIST & SOURCING</h4>
                            <p className="text-xl sm:text-2xl">Intent-driven search, centred on the cars and eras you actually care about.</p>
                        </div>
                        <div className="p-4 sm:p-6 gap-4 sm:gap-6 flex flex-col bg-gray-100 border border-gray-200 rounded-2xl">
                            <h4 className="text-2xl sm:text-3xl font-semibold">CHAT WITH OLLE</h4>
                            <p className="text-xl sm:text-2xl">Clear answers, no jargon. Ask questions, refine your brief, or explore options.</p>
                        </div>
                        <div className="p-4 sm:p-6 gap-4 sm:gap-6 flex flex-col bg-gray-100 border border-gray-200 rounded-2xl sm:col-span-2">
                            <h4 className="text-2xl sm:text-3xl font-semibold">DOCUMENTS</h4>
                            <p className="text-xl sm:text-2xl">{`Service history and paperwork organised, attached to each car’s record.`}</p>
                        </div>
                        <div className="p-4 sm:p-6 gap-4 sm:gap-6 flex flex-col bg-gray-100 border border-gray-200 rounded-2xl sm:col-span-3">
                            <h4 className="text-2xl sm:text-3xl font-semibold">INBOX</h4>
                            <p className="text-xl sm:text-2xl">{`Private opportunities surfaced quietly, so you only see what’s relevant.`}</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col w-full sm:hidden pt-6 pb-12 gap-4">
                    <AccessButton />
                    <LoginButton />
                </div>
            </div>
        </div>
    )
}