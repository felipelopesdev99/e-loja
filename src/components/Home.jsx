import { produtos } from "../Produtos"
import { useState } from "react"
import { Link } from "react-router-dom"
import { Search } from "lucide-react"
function Home({carrinho, setCarrinho, addAoCarrinho}) {

  const [ preco, setPreco ] = useState("")

  const [ buscar, setBuscar ] = useState("")

  const [ categoria, setCategoria ] = useState("")
  
  
  const novoBuscar = produtos
    .filter((element) => element.nome.toLowerCase().includes(buscar.toLowerCase()))
    .filter((element) => element.categoria.toLowerCase().includes(categoria.toLowerCase()))
    
    if( preco === "Menor"){
      novoBuscar.sort((a, b) => a.preco - b.preco)
    }else if( preco === "Maior"){
      novoBuscar.sort((a, b) => b.preco - a.preco)
    }

console.log(carrinho)
  return (
<div>
  <div className="flex flex-col md:flex-row gap-4 p-3">

    <div className="relative w-full">

    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /> 
      
      <input 
        className="border border-gray-300 rounded-lg w-full bg-white pl-10 py-3 pr-3 hover:border-blue-900 "
        type="text"
        value={buscar}
        placeholder="Pesquisar Produto..."
        onChange={(e) => setBuscar(e.target.value)}
      />

    </div>

      <select
        className="border border-gray-300 rounded-lg w-full md:w-100 bg-white py-3 px-3 text-gray-500 hover:border-blue-900"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >

        <option value="">Todas</option>
        <option value="Celulares">Celulares</option>
        <option value="Periféricos">Periféricos</option>
        <option value="Acessórios">Acessórios</option>
        <option value="Áudio">Áudio</option>
        <option value="Monitores">Monitores</option>
      </select>

      <select
        className="border border-gray-300 rounded-lg w-full md:w-100 bg-white py-3 px-3 text-gray-500 hover:border-blue-900"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      >

        <option value="">Ordem padrão</option>
        <option value="Menor">Menor preço</option>
        <option value="Maior">Maior Preço</option>
      </select>
      
  </div>
  
      <p className="px-5 text-gray-500 font-bold">{novoBuscar.length} produtos encontrados</p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">

      {novoBuscar.length === 0 && 
        <p>Nenhum produto encontrado</p>
      }
        {novoBuscar.map((element) => (
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-4 transition-shadow hover:shadow-lg gap-3 flex-col flex"
                key={element.id}>
                <img
                  src={element.imagem}
                  alt={element.nome}
                  className="w-full h-48 object-cover rounded-lg mx-auto"
                />
                <p 
                  className="text-gray-500"
                >
                  {element.categoria}
                </p>

                <h2 
                  className="text-lg font-semibold"
                >
                  {element.nome}
                </h2>

                <h2 
                  className="text-2xl font-bold text-blue-900"
                >
                  {element.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                  })}
                </h2>

                <button 
                  className="mt-auto bg-orange-600 text-white rounded-lg py-3 px-4 font-semibold hover:bg-orange-300 transition-colors cursor-pointer " 
                  onClick={() => addAoCarrinho(element)}
                >
                  Adicionar ao Carrinho
                </button>

                <Link 
                  className="text-center text-blue-500 hover:text-blue-800"
                  to={`/produto/${element.id}`}
                >
                  Ver Detalhe
                </Link>

            </div>
        ))}

  </div>
</div>
  )
}

export default Home