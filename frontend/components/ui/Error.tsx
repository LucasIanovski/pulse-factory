interface Props {
  message: string
}

export default function Error({
  message,
}: Props) {
  return (
    <div className="bg-red-500/20 border border-red-500 rounded-xl p-4 text-red-400">
      {message}
    </div>
  )
}