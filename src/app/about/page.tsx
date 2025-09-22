// app/about/page.tsx
import Image from "next/image"

const skills = [
    { name: "JavaScript", category: "Frontend" },
    { name: "TypeScript", category: "Frontend" },
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "MySQL", category: "Database" },
    { name: "REST APIs", category: "Backend" },
    { name: "GraphQL", category: "Backend" },
    { name: "Database Management", category: "Database" },
    { name: "CI/CD", category: "Tools" }
]

const categoryColors: Record<string, string> = {
    Frontend: "bg-blue-100 text-blue-800 hover:bg-blue-200",
    Backend: "bg-green-100 text-green-800 hover:bg-green-200",
    Database: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
    Tools: "bg-purple-100 text-purple-800 hover:bg-purple-200"
}

const AboutPage = () => {
    return (
        <main className="bg-gray-50 flex flex-col items-center py-16 px-4">
            <div className="max-w-4xl text-center">
                <div className="bg-white p-8 rounded-xl shadow-lg mb-12">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                        <Image
                            src="https://avatars.githubusercontent.com/u/46616395?v=4"
                            alt="Austin Nicholas Tham"
                            width={150}
                            height={150}
                            className="rounded-full border-4 border-gray-300"
                        />
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-4">
                                About Me
                            </h1>
                            <p className="text-gray-700">
                                Hi! I'm Austin Nicholas Tham, a Full-stack Web
                                Developer and recent Informatics graduate. I'm
                                passionate about building clean, modern, and
                                responsive web applications, and I enjoy turning
                                ideas into digital reality.
                            </p>
                        </div>
                    </div>
                </div>

                <section className="text-left md:text-center mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                        Skills
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {skills.map((skill) => (
                            <span
                                key={skill.name}
                                className={`px-4 py-2 rounded-full font-medium text-sm transition ${
                                    categoryColors[skill.category]
                                }`}
                            >
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </section>

                <section className="text-center mb-12">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                        Contact
                    </h2>
                    <div className="inline-flex flex-col md:flex-row items-center bg-white shadow-sm rounded-xl p-6 gap-4">
                        <div className="text-center">
                            <p className="text-gray-700">
                                Contact me via{" "}
                                <a
                                    href="mailto:austinnicholastham@gmail.com"
                                    className="text-blue-600 hover:underline font-medium"
                                >
                                    austinnicholastham@gmail.com
                                </a>
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}

export default AboutPage
