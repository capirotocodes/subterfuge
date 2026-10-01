export default function Sobre() {
  return (
    <main style={{ maxWidth: "720px" }}>
      <div
        className="sobre-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}aboutme.jpg)`,
        }}
      />
      <div className="sobre-gradient" aria-hidden="true" />
      <section className="hero-section">
        <h2>Sobre</h2>
        <div className="divider" />
      </section>

      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <span className="selo">Quem sou eu</span>
      </div>

      <article className="texto-sobre">
        <p>
          Meu nome é <strong>A. Neil</strong>. Nascido e criado no interior de
          São Paulo onde tudo era mato antes de virar presídio, aka Hortocity
          Surfbeach — mas carregando o alívio de ter nascido em Campinas, muito
          antes de Hortolândia ter sua primeira maternidade e gerar
          hortolandenses.
        </p>
        <p>
          Filho de um Oficial da FEB, que se estivesse vivo teria 110 anos. O
          Pinto de Carvalho original — pois quando eu nasci ele já tinha 68
          anos. Fui literalmente o último suspiro; não durou 2 anos depois desse
          último esforço.
        </p>

        <div className="pull-quote">
          <p>"Não há coisa pior na vida, do que a própria vida."</p>
          <cite>— Carolina Maria de Jesus</cite>
        </div>

        <p>
          Criei esse site como um trabalho acadêmico. Acabou que fico me
          divertindo postando as leituras que faço com a Conja, e outras
          paralelas. A leitura é um subterfúgio — e seguimos.
        </p>
        <p>
          Atualmente no primeiro ano de ADS (Análise e Desenvolvimento de
          Sistemas) no Mackenzie, mas já com uma bagagem de 22 anos na área de
          TI — ainda me perguntando como cheguei até aqui.
        </p>
        <p>
          Músico, pseudo-escritor, ainda fazendo amizade com os Mnemônicos,
          nessa breve passagem.
        </p>
      </article>

      <section className="banda-section">
        <p className="banda-kicker">O outro subterfúgio</p>
        <a
          href="https://www.laconist.com"
          target="_blank"
          rel="noopener noreferrer"
          className="banda-link"
          aria-label="Laconist — site oficial da banda"
        >
          <span className="banda-sheen" aria-hidden="true" />
          <span className="banda-logo-wrap">
            <img
              src="https://laconist.com/logo.png"
              alt="Laconist"
              className="banda-logo"
              loading="lazy"
            />
          </span>
          <span className="banda-divider" aria-hidden="true" />
          <span className="banda-cta">
            laconist.com
            <svg
              className="arrow-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </span>
        </a>
      </section>

      <section className="skoob-section">
        <p className="skoob-label">
          Acompanha as minhas leituras e estante virtual no Skoob.
        </p>
        <a
          href="https://skoob.com.br/profile/10609993-chaostream"
          target="_blank"
          rel="noopener noreferrer"
          className="skoob-link"
        >
          <svg className="skoob-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 5.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5S9 9.83 9 9s.67-1.5 1.5-1.5zm3 0c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5S12 9.83 12 9s.67-1.5 1.5-1.5zM12 18c-2.21 0-4-1.34-4-3h1.5c0 .83 1.12 1.5 2.5 1.5s2.5-.67 2.5-1.5H16c0 1.66-1.79 3-4 3z" />
          </svg>
          Perfil no Skoob
          <svg
            className="arrow-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17l9.2-9.2M17 17V7H7" />
          </svg>
        </a>
      </section>
    </main>
  );
}
