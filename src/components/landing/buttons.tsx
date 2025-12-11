


export function AccessButton ({className}: {className?: string}) {
    return (
        <button className={`w-full sm:w-fit h-12 rounded-lg bg-foreground text-white font-medium text-xl px-4 ${className}`}>
            <span className="not-sm:in-[.short]:hidden">Apply for </span>
            Early Access
        </button>
    )
}

export function LoginButton ({className}: {className?: string}) {
    return (
        <button className={`w-full sm:w-fit h-12 rounded-lg bg-gray-100 border border-gray-200 font-medium text-xl px-4 ${className}`}>
            Login
        </button>
    )
}