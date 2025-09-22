"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Post } from "@/types/post"
import { Comment as CommentType } from "@/types/comment"
import Loading from "@/components/loading"
import Comment from "@/components/comment"

const PostDetailPage = () => {
    const { id } = useParams()
    const [post, setPost] = useState<Post | null>(null)
    const [comments, setComments] = useState<CommentType[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const [postRes, commentsRes] = await Promise.all([
                    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
                    fetch(
                        `https://jsonplaceholder.typicode.com/posts/${id}/comments`
                    )
                ])

                if (!postRes.ok || !commentsRes.ok) {
                    throw new Error("Failed to fetch data")
                }

                const postData = await postRes.json()
                const commentsData = await commentsRes.json()

                setPost(postData)
                setComments(commentsData)
            } catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        if (id) fetchData()
    }, [id])

    if (loading) return <Loading className="my-auto" />
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>
    if (!post)
        return <p className="text-gray-500 text-center mt-10">Post not found</p>

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <section>
                <button
                    onClick={() => window.history.back()}
                    className="cursor-pointer text-blue-500 hover:underline mb-6"
                >
                    &larr; Back
                </button>
            </section>

            <article className="mb-12">
                <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
                <p className="text-lg text-slate-700 whitespace-pre-line">
                    {post.body}
                </p>
            </article>

            <section>
                <h2 className="text-2xl font-semibold mb-6">Comments</h2>
                <div className="space-y-4">
                    {comments.map((c) => (
                        <Comment
                            key={c.id}
                            name={c.name}
                            email={c.email}
                            body={c.body}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default PostDetailPage
