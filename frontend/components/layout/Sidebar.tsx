"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  FaTachometerAlt,
  FaMicrochip,
  FaServer,
  FaUsers,
} from "react-icons/fa"

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: FaTachometerAlt,
  },
  {
    label: "IoT",
    href: "/iot",
    icon: FaMicrochip,
  },
  {
    label: "Devices",
    href: "/devices",
    icon: FaServer,
  },
  {
    label: "Usuários",
    href: "/usuarios",
    icon: FaUsers,
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[260px] min-h-screen bg-[#111318] border-r border-[#2b313d] p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-green-500">
          Pulse Factory
        </h1>

        <p className="text-gray-500 text-sm">
          SCADA Industrial
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const active =
            pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3
                px-4 py-3 rounded-lg
                transition-all duration-200
                ${
                  active
                    ? "bg-green-500/20 text-green-400 border border-green-500"
                    : "text-gray-400 hover:bg-[#1a1d24]"
                }
              `}
            >
              <item.icon size={18} />

              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}