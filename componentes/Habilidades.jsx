const habilidades = [
  'React',
  'JavaScript',
  'HTML',
  'CSS',
  'Node.js',
  'MySQL',
]

function Habilidades() {
  return (
    <section id="habilidades">
      <h2>Habilidades</h2>
      <ul>
        {habilidades.map((habilidade, index) => (
          <li key={index}>{habilidade}</li>
        ))}
      </ul>
    </section>
  )
}

export default Habilidades

//habilidades é um array de strings ; habilidades.map -> metodo faz cada elemento do array ser um elemento de lista.