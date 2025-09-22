const Footer = () => {
    return (
        <footer className="w-full bg-slate-800 text-gray-300 py-6 mt-auto">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                <p>
                    © {new Date().getFullYear()} Austin Nicholas Tham. All
                    rights reserved.
                </p>
                <div className="flex gap-6">
                    <a
                        href="https://github.com/austinnick112"
                        target="_blank"
                        className="hover:text-yellow-300"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://www.linkedin.com/in/austinnick112/"
                        target="_blank"
                        className="hover:text-yellow-300"
                    >
                        LinkedIn
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer