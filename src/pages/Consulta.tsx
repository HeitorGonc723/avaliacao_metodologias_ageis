import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { consultaSchema, type ConsultaFormData } from "../schemas/consultaSchema"
import { Button } from "../components/Button"

type Pet = {
  id: number
  title: string
  category: string
}

type Consulta = {
  id: number
  pet: string
  date: string
  time: string
  reason?: string
}

export default function Consultas() {

  const [pets, setPets] = useState<Pet[]>([])
  const [consultas, setConsultas] = useState<Consulta[]>([])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConsultaFormData>({
    resolver: zodResolver(consultaSchema),
  })

  function onSubmit(data: ConsultaFormData) {

    const novaConsulta: Consulta = {
      id: Date.now(),
      pet: data.pet,
      date: data.date,
      time: data.time,
      reason: data.reason,
    }

    const updated = [...consultas, novaConsulta]

    setConsultas(updated)

    localStorage.setItem("consultas", JSON.stringify(updated))

    reset()
  }

  function removeConsulta(id: number) {

    const updated = consultas.filter((c) => c.id !== id)

    setConsultas(updated)

    localStorage.setItem("consultas", JSON.stringify(updated))
  }

  useEffect(() => {

    const savedPets = localStorage.getItem("pets")

    if (savedPets) {
      setPets(JSON.parse(savedPets))
    }

  }, [])

  useEffect(() => {

    const savedConsultas = localStorage.getItem("consultas")

    if (savedConsultas) {
      setConsultas(JSON.parse(savedConsultas))
    }

  }, [])

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6 gap-6">

      <div className="bg-white w-full max-w-2xl rounded-xl p-4 flex items-center gap-4 shadow">

        <div className="text-2xl">
          🩺
        </div>

        <div>

          <h2 className="font-semibold text-gray-800">
            Dr. Silva
          </h2>

          <p className="text-sm text-gray-600">
            CRMV 12345 · Clínica Veterinária
          </p>

        </div>

      </div>

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-md border p-8">

        <div className="flex flex-col items-center mb-6">

          <div className="text-2xl mb-2">
            📅
          </div>

          <h1 className="text-2xl font-semibold text-gray-800">
            Agendar Consulta
          </h1>

          <p className="text-gray-500 text-sm">
            Selecione o pet e preencha os dados da consulta.
          </p>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >

          <div>

            <label className="text-sm font-medium text-gray-700">
              Pet
            </label>

            <select
              className="w-full px-3 py-2 rounded-lg border bg-gray-50"
              {...register("pet")}
            >

              <option value="">
                Selecione o pet
              </option>

              {pets.map((pet) => (

                <option key={pet.id} value={pet.title}>
                  {pet.title} - {pet.category}
                </option>

              ))}

            </select>

            {errors.pet && (
              <p className="text-red-500 text-sm">
                {errors.pet.message}
              </p>
            )}

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label className="text-sm font-medium text-gray-700">
                Data
              </label>

              <input
                type="date"
                className="w-full px-3 py-2 rounded-lg border bg-gray-50"
                {...register("date")}
              />

              {errors.date && (
                <p className="text-red-500 text-sm">
                  {errors.date.message}
                </p>
              )}

            </div>

            <div>

              <label className="text-sm font-medium text-gray-700">
                Horário
              </label>

              <input
                type="time"
                className="w-full px-3 py-2 rounded-lg border bg-gray-50"
                {...register("time")}
              />

              {errors.time && (
                <p className="text-red-500 text-sm">
                  {errors.time.message}
                </p>
              )}

            </div>

          </div>

          <div>

            <label className="text-sm font-medium text-gray-700">
              Motivo
            </label>

            <textarea
              placeholder="Descreva o motivo da consulta..."
              className="w-full px-3 py-2 rounded-lg border bg-gray-50 h-24"
              {...register("reason")}
            />

          </div>

          <Button
            type="submit"
            className="bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition"
          >
            Agendar
          </Button>

        </form>

      </div>

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-md border p-6">

        <h2 className="text-lg font-semibold mb-4">
          Consultas Agendadas
        </h2>

        {consultas.length === 0 && (
          <p className="text-gray-500 text-sm">
            Nenhuma consulta cadastrada.
          </p>
        )}

        <ul className="flex flex-col gap-3">

          {consultas.map((consulta) => (

            <li
              key={consulta.id}
              className="border rounded-lg p-3 flex justify-between items-center"
            >

              <div>

                <p className="font-medium">
                  {consulta.pet}
                </p>

                <p className="text-sm text-gray-500">
                  {consulta.date} • {consulta.time}
                </p>

                {consulta.reason && (
                  <p className="text-sm text-gray-600">
                    {consulta.reason}
                  </p>
                )}

              </div>

              <button
                onClick={() => removeConsulta(consulta.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remover
              </button>

            </li>

          ))}

        </ul>

      </div>

    </div>

  )
}