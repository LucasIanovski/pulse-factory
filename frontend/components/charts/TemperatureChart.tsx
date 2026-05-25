"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts"

import { SensorData } from "@/types"

interface Props {
  data: SensorData[]
}

export default function TemperatureChart({
  data,
}: Props) {
  const chartData = data.map((sensor) => ({
    id: sensor.id,
    temperatura: Number(
      sensor.temperatura.toFixed(2)
    ),
  }))

  const latestTemp =
    chartData[chartData.length - 1]
      ?.temperatura || 0

  const maxTemp = Math.max(
    ...chartData.map(
      (item) => item.temperatura
    ),
    0
  )

  const minTemp = Math.min(
    ...chartData.map(
      (item) => item.temperatura
    ),
    0
  )

  const isCritical = latestTemp >= 80
  const isWarning =
    latestTemp >= 60 && latestTemp < 80

  return (
    <div className="bg-[#1a1d24] border border-[#2b313d] rounded-2xl p-6 h-[450px] shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-green-500">
            Tendência de Temperatura
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Monitoramento térmico em
            tempo real
          </p>
        </div>

        <div
          className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
            isCritical
              ? "bg-red-500/20 text-red-400 border-red-500"
              : isWarning
              ? "bg-yellow-500/20 text-yellow-400 border-yellow-500"
              : "bg-green-500/20 text-green-400 border-green-500"
          }`}
        >
          {latestTemp.toFixed(1)}°C
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-[#111318] rounded-xl p-4 border border-[#2b313d]">
          <p className="text-gray-400 text-sm">
            Temperatura Atual
          </p>

          <h3 className="text-2xl font-bold text-green-400 mt-1">
            {latestTemp.toFixed(1)}°C
          </h3>
        </div>

        <div className="bg-[#111318] rounded-xl p-4 border border-[#2b313d]">
          <p className="text-gray-400 text-sm">
            Temperatura Máxima
          </p>

          <h3 className="text-2xl font-bold text-red-400 mt-1">
            {maxTemp.toFixed(1)}°C
          </h3>
        </div>

        <div className="bg-[#111318] rounded-xl p-4 border border-[#2b313d]">
          <p className="text-gray-400 text-sm">
            Temperatura Mínima
          </p>

          <h3 className="text-2xl font-bold text-blue-400 mt-1">
            {minTemp.toFixed(1)}°C
          </h3>
        </div>
      </div>

      <ResponsiveContainer
        width="100%"
        height="60%"
      >
        <LineChart data={chartData}>
          <CartesianGrid
            stroke="#2b313d"
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="id"
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af" }}
          />

          <YAxis
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af" }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#111318",
              border: "1px solid #2b313d",
              borderRadius: "12px",
              color: "#fff",
            }}
          />

          <ReferenceLine
            y={80}
            stroke="#ef4444"
            strokeDasharray="5 5"
            label="CRÍTICO"
          />

          <ReferenceLine
            y={60}
            stroke="#eab308"
            strokeDasharray="5 5"
            label="ALERTA"
          />

          <Line
            type="monotone"
            dataKey="temperatura"
            stroke="#22c55e"
            strokeWidth={4}
            dot={{
              r: 4,
              fill: "#22c55e",
            }}
            activeDot={{
              r: 7,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}