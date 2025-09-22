"use client"

import { useEffect, useState } from "react"
import { useParams, useSearchParams } from "next/navigation"
import { Post } from "@/types/post"
import { Comment as CommentType } from "@/types/comment"
import Loading from "@/components/loading"
import Comment from "@/components/comment"

type User = {
    id: number
    name: string
    email: string
}

const PostDetailPage = () => {
    const { id } = useParams()
    const searchParams = useSearchParams()
    const userId = searchParams.get("userId")

    const [post, setPost] = useState<Post | null>(null)
    const [author, setAuthor] = useState<User | null>(null)
    const [comments, setComments] = useState<CommentType[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const postRes = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${id}`
                )
                if (!postRes.ok) throw new Error("Failed to fetch post")
                const postData: Post = await postRes.json()
                setPost(postData)

                const [userRes, commentsRes] = await Promise.all([
                    fetch(
                        `https://jsonplaceholder.typicode.com/users/${
                            userId || postData.userId
                        }`
                    ),
                    fetch(
                        `https://jsonplaceholder.typicode.com/posts/${id}/comments`
                    )
                ])
                if (!userRes.ok || !commentsRes.ok)
                    throw new Error("Failed to fetch author or comments")
                const userData: User = await userRes.json()
                const commentsData: CommentType[] = await commentsRes.json()
                setAuthor(userData)
                setComments(commentsData)
            } catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        if (id) fetchData()
    }, [id, userId])

    if (loading) return <Loading className="my-auto" />
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>
    if (!post)
        return <p className="text-gray-500 text-center mt-10">Post not found</p>

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <button
                onClick={() => window.history.back()}
                className="flex items-center gap-2 px-4 py-2 text-blue-500 cursor-pointer hover:underline rounded-lg transition mb-6"
            >
                <span className="text-xl">&larr;</span> Back
            </button>

            <article className="bg-white rounded-xl shadow-lg p-6 mb-12 border border-gray-200 hover:shadow-2xl transition">
                <div className="flex flex-col gap-4 mb-4">
                    <h1 className="text-3xl font-bold">{post.title}</h1>

                    <div className="flex flex-row items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold">
                            {author?.name.charAt(0)}
                        </div>
                        <div>
                            {author && (
                                <p className="text-sm text-gray-500">
                                    By{" "}
                                    <span className="font-medium text-gray-700">
                                        {author.name}
                                    </span>{" "}
                                    • {author.email}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
                <p className="text-gray-700 text-lg whitespace-pre-line">
                    {post.body}
                </p>
            </article>

            <section>
                <h2 className="text-2xl font-semibold mb-6 border-b pb-2 border-gray-300">
                    Comments ({comments.length})
                </h2>
                {comments.length === 0 ? (
                    <p className="text-gray-500">No comments yet.</p>
                ) : (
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
                )}
            </section>
        </div>
    )
}

export default PostDetailPage
