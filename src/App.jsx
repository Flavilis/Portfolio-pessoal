import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Habilidades from '../componentes/Habilidades'
import Header from '../componentes/Header'
import Hero from '../componentes/Hero'
import Sobre from '../componentes/Sobre'
import Projetos from '../componentes/Projetos'
import Contato from '../componentes/Contato'
import './App.css'

// função App é o componente principal da aplicação, que gerencia o tema (claro ou escuro) e define as rotas para as diferentes páginas do portfólio.
function App() {
  const [tema, setTema] = useState('escuro')
  const location = useLocation()
//useEffect é um hook do React que executa uma função sempre que o componente é renderizado ou quando uma dependência muda. Nesse caso, ele verifica se há um hash na URL (por exemplo, #sobre) e rola a página para o elemento correspondente. Se não houver hash, ele rola a página para o topo.
  useEffect(() => {
    if (location.hash) {
      document.querySelector(location.hash)?.scrollIntoView()
      return
    }

    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  function alternarTema() {
    setTema(tema === 'escuro' ? 'claro' : 'escuro')
  }

  return (
    <div className={`app ${tema}`}>
      <Header tema={tema} alternarTema={alternarTema} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Sobre />
                <Habilidades />
              </>
            }
          /> 
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

//route aqui define as rotas e associa a um caminho cada uma delas.
export default App 
// essa parte é aquela que exporta o componente para ser usado em outros arquivos.
