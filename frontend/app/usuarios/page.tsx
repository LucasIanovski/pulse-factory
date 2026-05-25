"use client"

import { useEffect, useState } from "react"

import MainLayout from "@/components/layout/MainLayout"
import UsersTable from "@/components/tables/UsersTable"

import { getUsers } from "@/services/user.service"

interface User {
  id: number
  nome: string
  email: string
  password: string
}

export default function UsuariosPage() {
  const [users, setUsers] =
    useState<User[]>([])

  useEffect(() => {
    async function loadUsers() {
      const data = await getUsers()

      setUsers(data)
    }

    loadUsers()
  }, [])

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-green-500">
            Usuários do Sistema
          </h1>

          <p className="text-gray-400">
            Gestão operacional de usuários
          </p>
        </div>

        <UsersTable users={users} />
      </div>
    </MainLayout>
  )
}