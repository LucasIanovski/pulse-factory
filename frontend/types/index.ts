export interface User {
  id: number
  nome: string
  email: string
  password: string
}

export interface SensorData {
  id: number
  temperatura: number
  pressao: number
  umidade: number
  sensor_presenca: boolean
  trava_seguranca: boolean
}

export interface Device {
  id: number
  nome: string
  tipo: string
  status: string
}

export interface ApiStatus {
  online: boolean
  message: string
}