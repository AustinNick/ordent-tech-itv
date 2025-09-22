import Link from "next/link"

type Props = {
    id: number
    title: string
    body: string
    userId: number
    highlight?: boolean
}

const PostComponent = ({ id, title, body, userId, highlight }: Props) => {
    return (
        <Link
            href={{
                pathname: `/posts/${id}`,
                query: { userId }
            }}
        >
            <div
                className={`relative flex flex-col p-6 rounded-xl border shadow-sm transition 
      hover:shadow-md hover:scale-[1.01] cursor-pointer
      ${highlight ? "bg-yellow-50 border-yellow-400" : "bg-white"}`}
            >
                {highlight && (
                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-white text-xs font-bold px-3 py-1 rotate-12 shadow-md">
                        Featured
                    </span>
                )}

                <h4 className="text-lg font-semibold mb-2 line-clamp-1">
                    {title}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-3">{body}</p>
            </div>
        </Link>
    )
}

export default PostComponent
