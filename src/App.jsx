import { useState } from 'react'

const STEPS = [
  {
    icon: '✏️',
    title: 'Escrever',
    description: 'Código versionado no GitHub. Cada commit pode disparar o pipeline.',
  },
  {
    icon: '📦',
    title: 'Empacotar',
    description: 'GitHub Actions roda npm run build e gera os arquivos estáticos em /dist.',
  },
  {
    icon: '🚀',
    title: 'Subir',
    description: 'Os artefatos são enviados para o S3 ou publicados via AWS Amplify.',
  },
]

const TODAY = new Date().toLocaleDateString('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="page">
      <header className="header">
        <span className="header-discipline">CC3307 — Engenharia de Software na Prática</span>
      </header>

      <main className="main">
        <section className="hero">
          <h1 className="hero-title">Encontro 6</h1>
          <h2 className="hero-subtitle">DevOps &amp; Infraestrutura</h2>
          <p className="hero-desc">
            Deploy contínuo com GitHub Actions, Amazon S3 e AWS Amplify.
          </p>
        </section>

        <section className="counter-section">
          <p className="counter-label">Contador de cliques</p>
          <p className="counter-hint">
            (Estado React — isso <em>não</em> é HTML estático)
          </p>
          <div className="counter">
            <button
              className="counter-btn"
              onClick={() => setCount(c => c - 1)}
              aria-label="Diminuir"
            >
              −
            </button>
            <span className="counter-value">{count}</span>
            <button
              className="counter-btn"
              onClick={() => setCount(c => c + 1)}
              aria-label="Aumentar"
            >
              +
            </button>
          </div>
          <button
            className="counter-reset"
            onClick={() => setCount(0)}
          >
            Resetar
          </button>
        </section>

        <section className="pipeline-section">
          <h3 className="pipeline-title">O ciclo de deploy</h3>
          <div className="cards">
            {STEPS.map((step, i) => (
              <div className="card" key={step.title}>
                <div className="card-step">0{i + 1}</div>
                <div className="card-icon">{step.icon}</div>
                <h4 className="card-title">{step.title}</h4>
                <p className="card-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Deploy feito com GitHub Actions + AWS S3</span>
        <span className="footer-sep">·</span>
        <span>{TODAY}</span>
      </footer>
    </div>
  )
}
