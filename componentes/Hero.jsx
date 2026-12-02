import { Link } from 'react-router-dom'

function Hero() { // hero é um componente para apresentação inicial.
  return (
    <section id="inicio" className="hero">
      <div className="hero-texto">
        <p className="etiqueta">Sistemas de Informação · 2º ano</p>
        <h1>
          Olá, eu sou <span>Flávia</span>
        </h1>
        <p className="hero-descricao">
          Estudo banco de dados, cibersegurança e projetos em conformidade com a LGPD.
        </p>
        <div className="hero-botoes">
          <Link className="botao" to="/projetos">Ver projetos →</Link>
          <Link className="link-texto" to="/contato">Falar comigo ↗</Link>
        </div>
      </div>

      <figure className="foto">
        <img src="/foto.png" alt="Foto de Flávia Fernanda Silva" />
        <figcaption>FLÁVIA FERNANDA SILVA</figcaption> //figcaption é uma legenda para a imagem.
      </figure>
    </section>
  )
}

export default Hero