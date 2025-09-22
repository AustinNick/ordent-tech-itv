type CommentProps = {
    name: string
    email: string
    body: string
}

const Comment = ({ name, email, body }: CommentProps) => {
    return (
        <article className="border border-gray-200 rounded-lg p-4 shadow-sm transition  duration-200 bg-white hover:shadow-md hover:scale-[1.01]">
            <header className="mb-2">
                <p className="font-semibold text-slate-900">{name}</p>
                <p className="text-sm text-slate-500">{email}</p>
            </header>
            <p className="text-slate-700">{body}</p>
        </article>
    )
}

export default Comment
