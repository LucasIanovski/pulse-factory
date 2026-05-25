import api from "./api"

export async function getUsers() {
  try {
    const response = await api.get("/usuarios")

    return response.data
  } catch (error) {
    console.error(
      "Erro ao buscar usuários:",
      error
    )

    return []
  }
}