import Link from "next/link"

type Props = {
    id: number
    title: string
    body: string
    highlight?: boolean
}

const PostComponent = ({ id, title, body, highlight }: Props) => {
    return (
        <Link href={`/posts/${id}`}>
            <div
                className={`flex flex-col p-6 rounded-xl border shadow-sm transition 
      hover:shadow-md hover:scale-[1.01] cursor-pointer
      ${highlight ? "bg-yellow-50 border-yellow-400" : "bg-white"}`}
            >
                {highlight && (
                    <span className="text-xs font-bold text-yellow-600 uppercase mb-2">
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
