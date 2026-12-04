import { Link } from "react-router-dom"
import { ArrowLeft, Trash2 } from "lucide-react"

function Carrinho({carrinho, setCarrinho}) {

  function remover(id){
    const valorRemovido = carrinho.filter((e) => e.id !== id)
    setCarrinho(valorRemovido)
  }

  const totalItens = carrinho.reduce((acumulador, produto) => {
    return acumulador + produto.quantidade
  }, 0)
   
  if(carrinho.length === 0){
    return <h2 className="text-center text-2xl font-bold text-gray-500 mt-20">Carrinho vazio</h2>
  }

function diminuir(id){
  const valorAtualizado = carrinho.map((produto) => {
    if(produto.id === id){
      if(produto.quantidade <= 1){
        return produto
      }
      return{
        ...produto,
        quantidade: produto.quantidade - 1
      }
    }
    return produto
  })
  setCarrinho(valorAtualizado)
}

function aumentar(id){
  const valorAumentado = carrinho.map((produto) => {
    if(produto.id === id){
      return{
        ...produto,
        quantidade: produto.quantidade + 1
      }
    }
    return produto
  })
  setCarrinho(valorAumentado)
}

  const valorTotal = carrinho.reduce((acumulador, produto) => {
    return acumulador + produto.preco * produto.quantidade
  }, 0)

  return (
    <div className="max-w-7xl mx-auto p-6">

        <h1 className="text-3xl font-bold">Meu carrinho</h1>

        <p className="text-gray-500 mt-2">
          {totalItens} itens no Carrinho
        </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">

        <div className="lg:col-span-2 flex flex-col gap-4">
          {carrinho.map((element) => (
            <div key={element.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-sm p-5"
            >
              <img
                src={element.imagem}
                alt={element.nome}
                className="w-40 h-40 object-contain rounded-lg"
              />

              <h2 className="text-xl font-semibold">
                {element.nome}
              </h2>

              <h2 className="text-lg font-bold text-blue-900">
                {element.preco.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL"
                })} por unidade
              </h2>

              <button 
                onClick={() => remover(element.id)}
                className="text-red-500 hover:text-red-700 cursor-pointer mt-2"
              >
                <Trash2/> 
              </button>

              <div className="flex items-center gap-3 mt-4">
                <button 
                  onClick={() => diminuir(element.id)}
                  className="bg-gray-200 hover:bg-gray-300 rounded-lg px-4 py-2 cursor-pointer"
                >-
                </button>

                  <p className="font-semibold text-lg">{element.quantidade}</p>

                <button 
                  onClick={() => aumentar(element.id)}
                  className="bg-gray-200 hover:bg-gray-300 rounded-lg px-4 py-2 cursor-pointer"
                >+
                </button>
              </div>

            </div>
          ))}

            <Link 
              to={'/produtos'}
              className="md:col-span-2 flex items-center gap-2 text-blue-800 hover:text-blue-600">
              <ArrowLeft/> 
              Continuar Comprando
            </Link>

        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 h-fit">
          
          <h3 
            className="text-2xl font-bold text-blue-900"
          >
            Valor Total: {valorTotal.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL"
            })}
          </h3>
          
          <button
            className="w-full border bg-blue-900 text-white rounded-lg py-3 mt-4 hover:bg-blue-800 transition-colors cursor-pointer"
          >
            Finalizar compra
          </button>

          <button 
            onClick={() => setCarrinho([])}
            className="w-full border border-red-500 text-red-500 rounded-lg py-3 mt-4 hover:bg-red-50 transition-colors cursor-pointer"
          >Esvaziar carrinho
          </button>
        
        </div>

      </div>

    </div>
  )
}

export default Carrinho