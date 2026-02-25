import { NavLink } from "react-router-dom"

function Navbar() {
    const link = "hover:text-gray-300 transition"

    return (
        <nav className="w-full bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
            <NavLink to="/" className="text-xl font-bold text-white">
               🐾 PetHealth Lite
            </NavLink>

            <div className="flex gap-6">
                <NavLink to="/" className={link}>Home</NavLink>
                <NavLink to="/pacientes" className={link}>Pacientes</NavLink>
                <NavLink to="/consulta" className={link}>Consultas</NavLink>
                <NavLink to="/listagem" className={link}>Listagem</NavLink>
            </div>
        </nav>
    )
}

export default Navbar