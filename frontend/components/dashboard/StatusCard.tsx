interface Props {
  title: string
  value: string | number
  status?: "online" | "warning" | "offline"
}

export default function StatusCard({
  title,
  value,
  status = "online",
}: Props) {
  const statusColors = {
    online:
      "border-green-500 shadow-green-500/20",

    warning:
      "border-yellow-500 shadow-yellow-500/20",

    offline:
      "border-red-500 shadow-red-500/20",
  }

  return (
    <div
      className={`
        bg-[#1a1d24]
        border
        ${statusColors[status]}
        rounded-xl
        p-6
        shadow-lg
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:shadow-2xl
      `}
    >
      <p className="text-gray-400 text-sm uppercase tracking-wide">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-3">
        {value}
      </h2>
    </div>
  )
}