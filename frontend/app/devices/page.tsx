"use client"

import { useEffect, useState } from "react"

import MainLayout from "@/components/layout/MainLayout"
import DevicesTable from "@/components/tables/DevicesTable"

import { getDevices } from "@/services/device.service"

interface Device {
  id: number
  nome: string
  tipo: string
  status: string
}

export default function DevicesPage() {
  const [devices, setDevices] =
    useState<Device[]>([])

  useEffect(() => {
    async function loadDevices() {
      const data = await getDevices()

      setDevices(data)
    }

    loadDevices()
  }, [])

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-green-500">
            Devices Industriais
          </h1>

          <p className="text-gray-400">
            Monitoramento de dispositivos
          </p>
        </div>

        <DevicesTable devices={devices} />
      </div>
    </MainLayout>
  )
}