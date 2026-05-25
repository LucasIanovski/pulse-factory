import Sidebar from "./Sidebar"

interface Props {
  children: React.ReactNode
}

export default function MainLayout({
  children,
}: Props) {
  return (
    <div className="flex bg-[#0d1117] text-white min-h-screen">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8 scada-grid min-h-screen">
          {children}
        </div>
      </main>
    </div>
  )
}