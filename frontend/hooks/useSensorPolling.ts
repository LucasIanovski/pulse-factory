"use client"

import { useEffect, useState } from "react"
import { SensorData } from "@/types"
import { getIoTData } from "@/services/iot.service"

export function useSensorPolling(interval = 2000) {
  const [data, setData] = useState<SensorData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function fetchData() {
    try {
      const response = await getIoTData()

      setData(response)
      setError("")
    } catch {
      setError("Erro ao conectar com API industrial")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()

    const timer = setInterval(() => {
      fetchData()
    }, interval)

    return () => clearInterval(timer)
  }, [interval])

  return {
    data,
    loading,
    error,
  }
}