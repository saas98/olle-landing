import Image from "next/image";
import { AccessButton, LoginButton } from "./buttons";


export default function Header () {

    return (
        <header className="w-full h-20 sm:h-28 border-b border-(--border) flex items-center justify-center">
            <div className="max-w-[1320px] w-full flex flex-row justify-between items-center not-sm:px-6">
                <Image src={'/logo.png'} alt="Olle" width={98} height={40} className="w-[98px] h-10"/>
                <nav className="flex flex-row gap-10 items-center not-sm:hidden">
                    <a href="#hero" className="nav-item nav-active">
                        Home
                        <div className="w-6 h-1 rounded-sm in-[.nav-active]:bg-foreground"></div>
                    </a>
                    <a href="#what" className="nav-item">
                        What Olle Does
                        <div className="w-6 h-1 rounded-sm in-[.nav-active]:bg-foreground"></div>
                    </a>
                    <a href="#inside" className="nav-item">
                        Inside Olle
                        <div className="w-6 h-1 rounded-sm in-[.nav-active]:bg-foreground"></div>
                    </a>
                </nav>
                <div className="flex flex-row gap-4">
                    <AccessButton className="short"/>
                    <LoginButton className="not-sm:hidden"/>
                </div>
            </div>
        </header>
    )
}