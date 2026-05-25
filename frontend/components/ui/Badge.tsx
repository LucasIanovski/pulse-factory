interface Props {
  status: "online" | "warning" | "offline"
  text: string
}

export default function Badge({
  status,
  text,
}: Props) {
  const colors = {
    online: "bg-green-500/20 text-green-400 border-green-500",
    warning: "bg-yellow-500/20 text-yellow-400 border-yellow-500",
    offline: "bg-red-500/20 text-red-400 border-red-500",
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm border ${colors[status]}`}
    >
      {text}
    </span>
  )
}