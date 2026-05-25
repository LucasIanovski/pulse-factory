"use client"

import MainLayout from "@/components/layout/MainLayout"
import IoTTable from "@/components/tables/IoTTable"
import Loading from "@/components/ui/Loading"
import Error from "@/components/ui/Error"
import { useSensorPolling } from "@/hooks/useSensorPolling"
import TemperatureChart from "@/components/charts/TemperatureChart"

export default function IoTPage() {
  const { data, loading, error } = useSensorPolling()

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-green-500">
            Monitoramento IoT
          </h1>

          <p className="text-gray-400">
            Supervisão industrial em tempo real
          </p>
        </div>

        {loading && <Loading />}

        {error && (
          <Error message={error} />
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <IoTTable data={data} />

            <TemperatureChart data={data} />
          </div>
        )}
      </div>
    </MainLayout>
  )
}