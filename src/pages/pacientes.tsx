import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { pacienteSchema } from "../schemas/pacienteSchema"
import type { PacienteFormData } from "../schemas/pacienteSchema"
import { Input } from "../components/Input"
import { Button } from "../components/Button"

type Paciente = {
  id: number
  title: string
  category: string
  tutor: string
  phone: string
  problem?: string
  done: boolean
}

export default function Paciente() {

  const [pacientes, setPacientes] = useState<Paciente[]>([])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PacienteFormData>({
    resolver: zodResolver(pacienteSchema),
  })

  function onSubmit(data: PacienteFormData) {

    const newPaciente: Paciente = {
      id: Date.now(),
      title: data.title,
      category: data.category,
      tutor: data.tutor,
      phone: data.phone,
      problem: data.problem,
      done: false,
    }

    const updated = [...pacientes, newPaciente]

    setPacientes(updated)

    localStorage.setItem("pets", JSON.stringify(updated))

    reset()
  }


  useEffect(() => {

    const saved = localStorage.getItem("pets")

    if (saved) setPacientes(JSON.parse(saved))

  }, [])

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-xl rounded-2xl shadow-md border p-8">

        <div className="flex flex-col items-center mb-6">

          <div>
            🐕🐈
          </div>

          <h1 className="text-2xl font-semibold text-gray-800">
            Cadastrar Pet
          </h1>

          <p className="text-gray-500 text-sm">
            Preencha os dados do pet e seu tutor.
          </p>

        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          <div>

            <label className="text-sm font-medium text-gray-700">
              Nome do Pet
            </label>

            <Input
              placeholder="Ex: Thor"
              {...register("title")}
              error={errors.title?.message}
            />

          </div>
          
          <div>

            <label className="text-sm font-medium text-gray-700">
              Espécie
            </label>

            <select
              className="w-full px-3 py-2 rounded-lg border bg-gray-50"
              {...register("category")}
            >

              <option value="">Selecione</option>
              <option value="Cachorro">Cachorro</option>
              <option value="Gato">Gato</option>

            </select>

            {errors.category && (
              <p className="text-red-500 text-sm">
                {errors.category.message}
              </p>
            )}

          </div>

          <div>

            <label className="text-sm font-medium text-gray-700">
              Problema do Pet
            </label>

            <Input
              placeholder="Ex: Febre, vômito..."
              {...register("problem")}
              error={errors.problem?.message}
            />

          </div>

          <div>

            <label className="text-sm font-medium text-gray-700">
              Nome do Tutor
            </label>

            <Input
              placeholder="Ex: Kely Costa"
              {...register("tutor")}
              error={errors.tutor?.message}
            />

          </div>

          <div>

            <label className="text-sm font-medium text-gray-700">
              Número do Tutor
            </label>

            <Input
              placeholder="Ex: (32) 99999-9999"
              {...register("phone")}
              error={errors.phone?.message}
            />

          </div>

          <Button
            type="submit"
            className="bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-700 transition"
          >
            Cadastrar
          </Button>

        </form>

      </div>

    </div>
  )
}