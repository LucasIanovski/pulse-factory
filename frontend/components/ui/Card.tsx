interface Props {
  title: string
  children: React.ReactNode
}

export default function Card({
  title,
  children,
}: Props) {
  return (
    <div className="bg-[#1a1d24] border border-[#2b313d] rounded-xl p-6">
      <h2 className="text-gray-400 mb-4 text-sm uppercase tracking-wide">
        {title}
      </h2>

      {children}
    </div>
  )
}