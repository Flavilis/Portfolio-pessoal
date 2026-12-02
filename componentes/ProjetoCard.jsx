function ProjetoCard({ numero, titulo, categoria, descricao, tags = [], link }) {
  return (
    <article>
      <div className="card-topo">
        <span className="card-numero">{numero}</span>
        <span className="card-categoria">{categoria}</span>
      </div>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {link && (
        <a href={link} target="_blank" rel="noreferrer">Ver no GitHub ↗</a>
      )}
    </article>
  )
}

export default ProjetoCard

// É um modelo de card usado em projetos.