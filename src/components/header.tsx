"use client"

import Link from "next/link"

const Header = () => {
    return (
        <header className="w-full bg-blue-600 text-white py-5 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
                <Link href="/" className="text-3xl font-bold">
                    Post<span className="text-white bg-yellow-500 px-0.5 rounded">Hub</span>
                </Link>
                <nav className="flex gap-6 items-center">
                    <Link href="/" className="hover:text-yellow-300">
                        Home
                    </Link>
                    <Link href="/about" className="hover:text-yellow-300">
                        About
                    </Link>
                </nav>
            </div>
        </header>
    )
}

export default Header
