import './App.css'
import { useState, useEffect } from 'react'
import Home from './components/Home'
import Navbar from './components/Navbar'
import { BrowserRouter, Routes, Route} from "react-router-dom"
import Carrinho from './components/Carrinho'
import Detalhes from './components/Detalhes'

function App() {

  const [carrinho, setCarrinho] = useState(() => {
    const salvo = localStorage.getItem("carrinho")
    return salvo ? JSON.parse(salvo) : []
  },)

  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
  }, [carrinho])



  function addAoCarrinho(produto){
    const verificaçao = carrinho.find((element) => element.id === produto.id)
    
    if(!verificaçao){
      setCarrinho([...carrinho,{...produto, quantidade: 1}])

    }else{
      const adicionar = carrinho.map((element) => {
        if(element.id === produto.id)
          return{
            ...element,
            quantidade: element.quantidade + 1
        }
        return element
      })
      setCarrinho(adicionar)
    }
  }


  return (
    <>
    <BrowserRouter>
      <Navbar
        carrinho={carrinho}
        setCarrinho={setCarrinho}
      />

      <Routes>
        <Route path="/" element={
          <Home
            carrinho={carrinho}
            setCarrinho={setCarrinho}
            addAoCarrinho={addAoCarrinho} />}
        />
        <Route path='/produtos' element={          
          <Home
            carrinho={carrinho}
            setCarrinho={setCarrinho}
            addAoCarrinho={addAoCarrinho} />}
        />
        <Route path='/carrinho' element={
          <Carrinho
            carrinho={carrinho}
            setCarrinho={setCarrinho}/>}
        />
        <Route path='/produto/:id' element={<Detalhes addAoCarrinho={addAoCarrinho}/>} />
      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
