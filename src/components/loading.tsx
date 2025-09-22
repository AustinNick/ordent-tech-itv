type Props = {
    className?: string
}

const Loading = ({ className }: Props) => {
    return (
        <div className={`flex items-center justify-center ${className}`}>
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-600"></div>
        </div>
    )
}

export default Loading
