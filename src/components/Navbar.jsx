import { Link } from "react-router-dom"
import {ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from "react"

function Navbar({carrinho}) {

  const [menuAberto, setMenuAberto ] = useState(false)

  const valorTotal = carrinho.reduce((acumulador, produto) => {
    return acumulador + produto.quantidade
  }, 0)

  function alternarMenu() {
  setMenuAberto(!menuAberto)
}

  return (
    <nav className="flex flex-wrap justify-between items-center p-4 bg-orange-600 text-white ">
        <h2 className="text-2xl font-bold text-white">E-Loja</h2>

        <div className="flex gap-6 items-center">
            <Link to={"/"} className="hidden md:block text-white hover:text-blue-400 transition-colors py-2">
            Início</Link>

            <Link to={"/produtos"} className="hidden md:block text-white hover:text-blue-400 transition-colors py-2">
            Produtos</Link>

            <Link to={"/carrinho"} className="flex items-center gap-2 text-white hover:text-blue-300 transition-colors rounded-lg px-2 py-2 bg-blue-900">
            <ShoppingCart/> ({valorTotal})</Link> 

            <button onClick={alternarMenu} className="md:hidden cursor-pointer">
              {menuAberto ? <X /> : <Menu />}
            </button>

         </div>  

    {menuAberto && (
      <div className="md:hidden w-full flex flex-col gap-4 pt-4">
        <Link to="/">Início</Link>
        <Link to="/produtos">Produtos</Link>
      </div>
    )}  

  </nav>
  )
}

export default Navbar