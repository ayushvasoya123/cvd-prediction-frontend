"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ModeToggle() {
    const { setTheme, resolvedTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    // useEffect only runs on the client, so now we can safely show the UI
    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <button
                className="rounded-full p-2 transition-colors duration-300 relative bg-gray-200 text-gray-600"
                aria-label="Toggle theme"
                disabled
            >
                <Sun className="h-[1.2rem] w-[1.2rem]" />
            </button>
        )
    }

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    const isDark = resolvedTheme === "dark"

    return (
        <button
            onClick={toggleTheme}
            className={`
                rounded-full p-2 transition-all duration-300 relative
                ${isDark 
                    ? "bg-red-600 text-white shadow-lg hover:bg-red-700" 
                    : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                }
            `}
            aria-label="Toggle theme"
        >
            <Sun className={`h-[1.2rem] w-[1.2rem] transition-all duration-300 ${isDark ? "rotate-90 scale-0 absolute opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
            <Moon className={`h-[1.2rem] w-[1.2rem] transition-all duration-300 absolute inset-0 m-auto ${isDark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"}`} />
        </button>
    )
}
