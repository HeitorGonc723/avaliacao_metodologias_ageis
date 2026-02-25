import { useEffect, useState } from "react"

type Pet = {
  id: number
  title: string
  category: string
  tutor?: string
  phone?: string
  problem?: string
}

export default function Listagem() {

  const [pets, setPets] = useState<Pet[]>([])
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)

  useEffect(() => {
    const savedPets = localStorage.getItem("pets")

    if (savedPets) {
      setPets(JSON.parse(savedPets))
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-8">

      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-md border p-8">

        <div className="flex flex-col items-center mb-6">

          <div className="bg-green-100 p-3 rounded-xl mb-3">
            📋
          </div>

          <h1 className="text-2xl font-semibold text-gray-800">
            Pacientes Cadastrados
          </h1>

        </div>

        <table className="w-full">

          <thead>
            <tr className="text-gray-500 text-sm border-b">

              <th className="text-left py-3">
                Nome
              </th>

              <th className="text-left py-3">
                Espécie
              </th>

              <th className="text-left py-3">
                Tutor
              </th>

              <th className="text-left py-3">
                Número do Tutor
              </th>

              <th className="text-right py-3">
                Ações
              </th>

            </tr>
          </thead>

          <tbody>

            {pets.map((pet) => (

              <tr
                key={pet.id}
                className="border-b last:border-none"
              >

                <td className="py-4">
                  {pet.title}
                </td>

                <td className="py-4">
                  {pet.category}
                </td>

                <td className="py-4">
                  {pet.tutor || "Não informado"}
                </td>

                <td className="py-4">
                  {pet.phone || "Não informado"}
                </td>

                <td className="py-4 text-right">

                  <button
                    onClick={() => setSelectedPet(pet)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1 rounded-lg"
                  >
                    Detalhes
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        {selectedPet && (

          <div className="mt-6 border rounded-xl p-4 bg-gray-50">

            <h2 className="text-lg font-semibold mb-2">
              Detalhes do Paciente
            </h2>

            <p>
              <strong>Pet:</strong> {selectedPet.title}
            </p>

            <p>
              <strong>Espécie:</strong> {selectedPet.category}
            </p>

            <p>
              <strong>Tutor:</strong> {selectedPet.tutor || "Não informado"}
            </p>

            <p>
              <strong>Número do Tutor:</strong> {selectedPet.phone || "Não informado"}
            </p>

            <p>
              <strong>Problema:</strong> {selectedPet.problem || "Não informado"}
            </p>

            <button
              onClick={() => setSelectedPet(null)}
              className="mt-3 bg-red-500 text-white px-4 py-1 rounded"
            >
              Fechar
            </button>

          </div>

        )}

      </div>

    </div>
  )
}