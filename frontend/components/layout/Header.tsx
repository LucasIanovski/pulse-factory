export default function Header() {
  return (
    <header className="w-full h-20 border-b border-[#2b313d] bg-[#1a1d24] flex items-center justify-between px-8">
      <div>
        <h2 className="text-xl font-bold">
          Industrial SCADA Dashboard
        </h2>

        <p className="text-sm text-gray-400">
          Monitoramento IoT em Tempo Real
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />

        <span className="text-green-400 font-semibold">
          Sistema Online
        </span>
      </div>
    </header>
  )
}