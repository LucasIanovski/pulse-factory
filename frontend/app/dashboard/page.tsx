"use client"

import MainLayout from "@/components/layout/MainLayout"
import StatusCard from "@/components/dashboard/StatusCard"
import TemperatureChart from "@/components/charts/TemperatureChart"
import Loading from "@/components/ui/Loading"
import Error from "@/components/ui/Error"

import { useSensorPolling } from "@/hooks/useSensorPolling"

export default function DashboardPage() {
  const { data, loading, error } = useSensorPolling()

  const latestSensor = data[data.length - 1]

  const avgTemperature =
    data.length > 0
      ? (
          data.reduce(
            (acc, item) =>
              acc + item.temperatura,
            0
          ) / data.length
        ).toFixed(2)
      : "0"

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-4xl font-bold text-green-500">
            Pulse Factory SCADA
          </h1>

          <p className="text-gray-400">
            Sistema supervisório industrial
          </p>
        </div>

        {loading && <Loading />}

        {error && (
          <Error message={error} />
        )}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <StatusCard
                title="Sensores"
                value={data.length}
                status="online"
              />

              <StatusCard
                title="Temperatura Média"
                value={`${avgTemperature}°C`}
                status="online"
              />

              <StatusCard
                title="API"
                value="ONLINE"
                status="online"
              />

              <StatusCard
                title="Segurança"
                value={
                  latestSensor?.trava_seguranca
                    ? "ALERTA"
                    : "OK"
                }
                status={
                  latestSensor?.trava_seguranca
                    ? "offline"
                    : "online"
                }
              />
            </div>

            <TemperatureChart
              data={data}
            />
          </>
        )}
      </div>
    </MainLayout>
  )
}