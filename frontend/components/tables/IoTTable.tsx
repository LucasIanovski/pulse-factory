import { SensorData } from "@/types"
import Badge from "../ui/Badge"

interface Props {
  data: SensorData[]
}

export default function IoTTable({
  data,
}: Props) {
  return (
    <div className="bg-[#1a1d24] border border-[#2b313d] rounded-2xl overflow-hidden shadow-lg">
      <div className="p-6 border-b border-[#2b313d]">
        <h2 className="text-xl font-bold text-green-500">
          Sensores Industriais
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          Dados operacionais em tempo
          real
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#111318]">
            <tr>
              <th className="p-4 text-left text-gray-300">
                ID
              </th>

              <th className="p-4 text-left text-gray-300">
                Temperatura
              </th>

              <th className="p-4 text-left text-gray-300">
                Pressão
              </th>

              <th className="p-4 text-left text-gray-300">
                Umidade
              </th>

              <th className="p-4 text-left text-gray-300">
                Presença
              </th>

              <th className="p-4 text-left text-gray-300">
                Segurança
              </th>

              <th className="p-4 text-left text-gray-300">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((sensor) => {
              const critical =
                sensor.trava_seguranca

              return (
                <tr
                  key={sensor.id}
                  className="border-t border-[#2b313d] hover:bg-[#222834] transition-all"
                >
                  <td className="p-4 font-semibold">
                    #{sensor.id}
                  </td>

                  <td className="p-4">
                    <span className="text-green-400 font-semibold">
                      {sensor.temperatura.toFixed(
                        2
                      )}
                      °C
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="text-yellow-400 font-semibold">
                      {sensor.pressao.toFixed(
                        2
                      )}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="text-blue-400 font-semibold">
                      {sensor.umidade.toFixed(
                        2
                      )}
                      %
                    </span>
                  </td>

                  <td className="p-4">
                    {sensor.sensor_presenca ? (
                      <Badge
                        status="online"
                        text="ATIVO"
                      />
                    ) : (
                      <Badge
                        status="offline"
                        text="INATIVO"
                      />
                    )}
                  </td>

                  <td className="p-4">
                    {sensor.trava_seguranca ? (
                      <Badge
                        status="offline"
                        text="TRAVADA"
                      />
                    ) : (
                      <Badge
                        status="online"
                        text="LIBERADA"
                      />
                    )}
                  </td>

                  <td className="p-4">
                    {critical ? (
                      <Badge
                        status="offline"
                        text="CRÍTICO"
                      />
                    ) : (
                      <Badge
                        status="online"
                        text="OPERACIONAL"
                      />
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}