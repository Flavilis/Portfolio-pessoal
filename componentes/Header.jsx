import { Link } from 'react-router-dom'

function Header({ tema, alternarTema }) {
  return (
    <header>
      <Link className="marca" to="/">
        <span className="marca-inicial">F</span>
        Flávia Silva
      </Link>
      <nav>
        <Link to="/#sobre">Sobre</Link>
        <Link to="/#habilidades">Habilidades</Link>
        <Link to="/projetos">Projetos</Link>
        <Link to="/contato">Contato</Link>
        <button onClick={alternarTema}>
          {tema === 'escuro' ? '☀️ Claro' : '🌙 Escuro'}
        </button>
      </nav>
    </header>
  )
}

export default Header

// O header é o cabeçalho do topo da pagina, colocamos cada "pagina" como link e , ao clicar, vamos para a parte da pagina que o link indica.