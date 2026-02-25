import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Pacientes from "./pages/pacientes"
import "./App.css"
import Consulta from "./pages/Consulta"
import Listagem from "./pages/Listagem"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pacientes" element={<Pacientes />} />
        <Route path="/consulta" element={<Consulta />} />
        <Route path="/Listagem" element={<Listagem />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App