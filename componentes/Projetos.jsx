import { useState } from 'react'
import ProjetoCard from './ProjetoCard'

//usestate armazena o filtro de categoria selecionado pelo usuário, e atualiza a lista de projetos exibidos com base nesse filtro.
const projetos = [
  {
    titulo: 'Portifólio Pessoal',
    categoria: 'Em andamento',
    numero: '01',
    descricao:
      'Uma página para apresentar minha trajetória, meus estudos e os projetos que vou desenvolver.',
    tags: ['React', 'CSS', 'Vite'],
  },
  {
    titulo: 'Speed Learn Foundation',
    categoria: 'Começando',
    numero: '02',
    descricao:
      'Um site de onde alunos e entusiastas de qualquer area do conhecimento poderrão postar seus conteudos, compartilhar esperiencias, conversar e aprender uns com os outros. Claro que mantendo um ambiente seguro e respeitoso, com moderação e regras claras.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MySQL'],
    link: 'https://github.com/Flavilis/speed-learn-foundation'
  },
  {
    titulo: 'Gyro',
    categoria: 'Começando',
    numero: '03',
    descricao:
      'Um site especializado na criação de relatórios e graficos apartir de outros tipos de dados, como planilhas, arquivos CSV e JSON. O objetivo é facilitar a visualização, análise e criação de relatórios para empresas e profissionais de diversas áreas.',
    tags: ['React', 'useState', 'useEffect', 'Node.js', 'Express', 'MySQL'],
  },
  {
    titulo: 'Calculadora Api',
    categoria: 'Finalizado',
    numero: '04',
    descricao:
      'Uma calculadora que realiza operações matemáticas básicas por meio de uma API desenvolvida com FastAPI e Python. O servidor é executado com Uvicorn, as requisições são testadas no Insomnia e a interface utiliza HTML, CSS e JavaScript.',
    tags: ['FastAPI', 'Python', 'Uvicorn', 'Insomnia', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/Flavilis/Calculadora-Api-Final-Version'
  },
  {
    titulo: 'Mami Digital',
    categoria: 'Finalizado',
    numero: '03',
    descricao:
      'Um site feito para auxiliar mulheres durante a gestação, com dicas, agenda, exames e informações sobre o desenvolvimento do bebê. O site é desenvolvido com Node.js, Express e Sequelize, utilizando SQLite como banco de dados. Ele também conta com autenticação de usuários e upload de arquivos.',
    tags: ['JavaScript', 'Handlebars', 'CSS', 'Node.js', 'Express', 'Sequelize', 'SQLite', 'bcrypt', 'Helmet', 'Session', 'Multer'],
    link: 'https://github.com/Flavilis/MamiDigital'
  },
]

// criando as categorias.
const categorias = ['todos', 'Em andamento', 'Começando', 'Finalizado']

function Projetos() {
  const [filtro, setFiltro] = useState('todos')

  const visiveis =
    filtro === 'todos'
      ? projetos
      : projetos.filter((p) => p.categoria === filtro)

  return (
    <section id="projetos">
      <h2>Projetos</h2>
      <div className="filtros">
        {categorias.map((c) => (
          <button
            key={c}
            className={filtro === c ? 'active' : ''}
            onClick={() => setFiltro(c)}
          >
            {c === 'todos' ? 'Todos' : c}
          </button>
        ))}
      </div>
      {visiveis.map((p) => (
        <ProjetoCard
          key={p.titulo}
          numero={String(projetos.indexOf(p) + 1).padStart(2, '0')}
          titulo={p.titulo}
          categoria={p.categoria}
          descricao={p.descricao}
          tags={p.tags}
          link={p.link}
        />
      ))}
    </section>
  )
}

export default Projetos