"use client"

import { useEffect, useState } from "react"
import PostComponent from "../components/post"
import { Post } from "../types/post"
import Loading from "../components/loading"
import Header from "../components/header"
import Footer from "../components/footer"

export default function Home() {
    const [posts, setPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const fetchPosts = async () => {
        try {
            setLoading(true)
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/posts",
                {
                    method: "GET"
                }
            )

            const result = await res.json()

            setPosts(result)
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    return (
        <main className="flex-1 py-12">
            <section className="pb-16">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Welcome to Post
                        <span className="text-white bg-yellow-500 px-0.5 rounded">
                            Hub
                        </span>
                    </h1>
                    <p className="text-lg text-blue-400">
                        Sharing thoughts, stories, and ideas — powered by
                        JSONPlaceholder 🚀
                    </p>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4">
                {loading ? (
                    <Loading className="mt-10" />
                ) : error ? (
                    <p className="text-red-500 text-center">{error}</p>
                ) : posts.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-6">
                        {posts.map((post, idx) => (
                            <PostComponent
                                key={post.id}
                                id={post.id}
                                title={post.title}
                                body={post.body}
                                highlight={(idx + 1) % 5 === 0}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-center">
                        No post available
                    </p>
                )}
            </section>
        </main>
    )
}
