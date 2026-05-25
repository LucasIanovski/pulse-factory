import Badge from "../ui/Badge"

interface User {
  id: number
  nome: string
  email: string
  password: string
}

interface Props {
  users: User[]
}

export default function UsersTable({
  users,
}: Props) {
  if (users.length === 0) {
    return (
      <div className="bg-[#1a1d24] border border-yellow-500 rounded-2xl p-6">
        <h2 className="text-yellow-400 text-lg font-semibold">
          Nenhum usuário encontrado
        </h2>

        <p className="text-gray-400 mt-2">
          O backend ainda não possui
          usuários cadastrados.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-[#1a1d24] border border-[#2b313d] rounded-2xl overflow-hidden shadow-lg">
      <div className="p-6 border-b border-[#2b313d]">
        <h2 className="text-xl font-bold text-green-500">
          Operadores do Sistema
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          Usuários conectados ao
          ambiente supervisório
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#111318]">
            <tr>
              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Nome
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Credencial
              </th>

              <th className="p-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-[#2b313d] hover:bg-[#222834] transition-all"
              >
                <td className="p-4 font-semibold">
                  #{user.id}
                </td>

                <td className="p-4">
                  {user.nome}
                </td>

                <td className="p-4 text-cyan-400">
                  {user.email}
                </td>

                <td className="p-4 text-yellow-400">
                  {user.password}
                </td>

                <td className="p-4">
                  <Badge
                    status="online"
                    text="ATIVO"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}