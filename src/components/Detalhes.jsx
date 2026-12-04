import { useParams, Link } from "react-router-dom"
import { produtos } from "../Produtos"
import { ArrowLeft } from "lucide-react"

function Detalhes({addAoCarrinho}) {

    const { id } = useParams()

    const produtoFiltrado = produtos.find((element) => {
      return element.id === Number(id)
    })

    if(!produtoFiltrado){
    return <h2>Produto não encontrado</h2>
    }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      
      <Link 
        to={"/produtos"}
        className="md:col-span-2 flex items-center gap-2 text-blue-800 hover:text-blue-600"
        >
        <ArrowLeft/> 
        Voltar aos produtos
      </Link>

      <img
        src={produtoFiltrado.imagem}
        alt={produtoFiltrado.nome}
        className="w-full h-96 object-contain rounded-xl"
      />
          
      <div className="flex flex-col gap-4 justify-center">
        <h2 className="font-semibold text-4xl">{produtoFiltrado.nome}</h2>
        <h3 className="text-2xl text-gray-500">{produtoFiltrado.categoria}</h3>
        
        <h1 
          className="text-4xl font-semibold text-blue-800"
        >
          {produtoFiltrado.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </h1>

        <button 
          onClick={() => addAoCarrinho(produtoFiltrado)}
          className=" bg-blue-900 text-white rounded-lg py-3 px-4 font-semibold hover:bg-blue-800 transition-colors cursor-pointer">
          Adicionar ao Carrinho
        </button>
      </div>


    </div>
  )
}

export default Detalhes