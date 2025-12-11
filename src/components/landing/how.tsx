import Image from "next/image";


export default function How () {
    return (
        <>
        <div className="w-full border-b border-(--border)">
            <div className="max-w-[1320px] mx-auto sm:border-x border-(--border) not-sm:px-6">
                <div className="flex flex-col gap-3 py-6 sm:py-14 items-center">
                    <h2 className="text-4xl sm:text-[40px] font-bold text-center">HOW OLLE WORKS;</h2>
                    <p className="text-xl sm:text-2xl font-semibold text-[#9BA2AF] text-center">FROM WHAT YOU OWN TO WHAT IS NEXT</p>
                </div>
            </div>
            <div className="max-w-[1320px] mx-auto sm:border-x border-t border-(--border) not-sm:px-6">
                <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-1/2 flex">
                        <div className="flex-1 flex flex-col items-center gap-1.5 py-8 text-black not-sm:hidden">
                            <span className="font-semibold text-2xl">STEP</span>
                            <span className="font-semibold text-7xl">1</span>
                        </div>
                        <div className="sm:border-x border-(--border)">
                            <div className="rounded-2xl p-2 sm:p-6 bg-white border border-(--border)">
                                <Image src={'/step1.png'} alt="Step1" width={488} height={429} className="w-[360px] sm:w-[488px] h-[338px] sm:h-[429px] rounded-xl object-cover"/>
                            </div>
                        </div>
                    </div>
                    <div className="w-full sm:w-1/2 flex flex-col py-6 sm:p-8 gap-3 sm:gap-11">
                        <h2 className="font-semibold text-2xl sm:text-3xl not-sm:text-center"><span className="sm:hidden">1. </span>ADD WHAT YOU OWN</h2>
                        <p className="text-xl sm:text-2xl not-sm:text-center">Upload a photo.<br className="not-sm:hidden" />Olle identifies the car and builds a clean record, with your documents stored neatly alongside it.</p>
                    </div>
                </div>
            </div>
            <div className="max-w-[1320px] mx-auto sm:border-x border-t border-(--border) not-sm:px-6">
                <div className="flex flex-col sm:flex-row-reverse">
                    <div className="w-full sm:w-1/2 flex sm:flex-row-reverse">
                        <div className="flex-1 flex flex-col items-center gap-1.5 py-8 text-black not-sm:hidden">
                            <span className="font-semibold text-2xl">STEP</span>
                            <span className="font-semibold text-7xl">2</span>
                        </div>
                        <div className="sm:border-r border-(--border)">
                            <div className="rounded-2xl p-2 sm:p-6 bg-white border border-(--border)">
                                <Image src={'/step2.png'} alt="Step2" width={488} height={429} className="w-[360px] sm:w-[488px] h-[338px] sm:h-[429px] rounded-xl object-cover"/>
                            </div>
                        </div>
                    </div>
                    <div className="w-full sm:w-1/2 flex flex-col py-6 sm:p-8 gap-3 sm:gap-11 sm:border-r border-(--border)">
                        <h2 className="font-semibold text-2xl sm:text-3xl not-sm:text-center"><span className="sm:hidden">2. </span>ADD WHAT IS NEXT</h2>
                        <p className="text-xl sm:text-2xl not-sm:text-center">{`Tell Olle what you’re looking for.`}<br className="not-sm:hidden" />It focuses the search around your taste, not generic filters.</p>
                    </div>
                </div>
            </div>
            <div className="max-w-[1320px] mx-auto sm:border-x border-t border-(--border) not-sm:px-6">
                <div className="flex flex-col sm:flex-row">
                    <div className="w-full sm:w-1/2 flex">
                        <div className="flex-1 flex flex-col items-center gap-1.5 py-8 text-black not-sm:hidden">
                            <span className="font-semibold text-2xl">STEP</span>
                            <span className="font-semibold text-7xl">3</span>
                        </div>
                        <div className="sm:border-x border-(--border)">
                            <div className="rounded-2xl p-2 sm:p-6 bg-white border border-(--border)">
                                <Image src={'/step3.png'} alt="Step3" width={488} height={429} className="w-[360px] sm:w-[488px] h-[338px] sm:h-[429px] rounded-xl object-cover"/>
                            </div>
                        </div>
                    </div>
                    <div className="w-full sm:w-1/2 flex flex-col py-6 sm:p-8 gap-3 sm:gap-11">
                        <h2 className="font-semibold text-2xl sm:text-3xl not-sm:text-center"><span className="sm:hidden">3. </span>SEE REAL OPPORTUNITIES</h2>
                        <p className="text-xl sm:text-2xl not-sm:text-center">{`When you’re ready to buy, Olle brings you relevant matches from both the open market and a growing private network—quietly, and on your terms.`}</p>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}