import api from "./api"
import { SensorData } from "@/types"

export async function getIoTData(): Promise<SensorData[]> {
  const response = await api.get("/iot")
  return response.data
}

export async function getSensorById(id: number): Promise<SensorData> {
  const response = await api.get(`/sensor/${id}`)
  return response.data
}

export async function updateSensor(
  id: number,
  data: Partial<SensorData>
) {
  const response = await api.put(`/sensor/${id}`, data)
  return response.data
}