import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
            
            <h1 className="text-9xl -mt-20 mb-14">🐾</h1>
            
            <h1 className="text-4xl font-bold mb-10">
               Bem-vindo ao PetHealth Lite
            </h1>
            <h2 className="text-xl text-gray-700 mb-6"> 
               Gerencie seus pacientes e consultas veterinárias de forma simples, rápida e organizada.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">

                <Link
                    to="/pacientes"
                    className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition"
                >
                    <h2 className="text-2xl font-semibold mb-2">Cadastrar Pet</h2>
                    <p className="text-gray-600">
                       Registre novos pets e seus tutores no sistema.
                    </p>
                </Link>

                <Link
                    to="/consulta"
                    className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition"
                >
                    <h2 className="text-2xl font-semibold mb-2">Agendar Consulta</h2>
                    <p className="text-gray-600">
                        Marque consultas veterinárias para seus pacientes.
                    </p>
                </Link>

                <Link
                    to="/listagem"
                    className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition"
                >
                    <h2 className="text-2xl font-semibold mb-2">Ver Pacientes</h2>
                    <p className="text-gray-600">
                        Visualize todos os pacientes cadastrados.
                    </p>
                </Link>

            </div>
        </div>
    )
}

export default Home