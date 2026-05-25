import Badge from "../ui/Badge"

interface Device {
  id: number
  nome: string
  tipo: string
  status: string
}

interface Props {
  devices: Device[]
}

export default function DevicesTable({
  devices,
}: Props) {
  if (devices.length === 0) {
    return (
      <div className="bg-[#1a1d24] border border-yellow-500 rounded-2xl p-6">
        <h2 className="text-yellow-400 text-lg font-semibold">
          Nenhum dispositivo encontrado
        </h2>

        <p className="text-gray-400 mt-2">
          O backend não retornou
          dispositivos.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-[#1a1d24] border border-[#2b313d] rounded-2xl overflow-hidden shadow-lg">
      <div className="p-6 border-b border-[#2b313d]">
        <h2 className="text-xl font-bold text-green-500">
          Dispositivos Industriais
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          Equipamentos monitorados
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
                Tipo
              </th>

              <th className="p-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {devices.map((device) => (
              <tr
                key={device.id}
                className="border-t border-[#2b313d] hover:bg-[#222834] transition-all"
              >
                <td className="p-4 font-semibold">
                  #{device.id}
                </td>

                <td className="p-4">
                  {device.nome}
                </td>

                <td className="p-4 text-cyan-400">
                  {device.tipo}
                </td>

                <td className="p-4">
                  {device.status ===
                  "online" ? (
                    <Badge
                      status="online"
                      text="ONLINE"
                    />
                  ) : (
                    <Badge
                      status="offline"
                      text="OFFLINE"
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}