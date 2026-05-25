import api from "./api"

export async function getDevices() {
  try {
    const response = await api.get("/devices")

    return response.data
  } catch (error) {
    console.error(
      "Erro ao buscar devices:",
      error
    )

    return []
  }
}