import { useScrollReveal } from "../hooks/useScrollReveal";

const currentBooks = [
  {
    img: "humilhados.png",
    alt: "Capa - Humilhados e Ofendidos",
    title: "Humilhados e Ofendidos",
    author: "Fiódor Dostoiévski",
    badge: "reading",
  },
];

export default function Home() {
  const gridRef = useScrollReveal(".book-card");

  return (
    <main style={{ maxWidth: "1000px" }}>
      <div
        className="home-faustian"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}faustian.png)`,
        }}
      />
      <div className="home-gradient" aria-hidden="true" />

      <section className="hero-section hero-section--home">
        <h2>O Subterfúgio</h2>
        <div className="divider" />
        <p className="subtitle">
          Literatura e Death Metal
        </p>
      </section>

      <div className="section-heading">
        <h3>Leituras Atuais</h3>
      </div>

      <div className="books-grid" ref={gridRef}>
        {currentBooks.map(({ img, alt, title, author, badge }) => (
          <article className="book-card" key={title}>
            <div className="book-cover">
              <span className={`status-badge status-badge--${badge}`}>
                {badge === "reading" ? "Lendo agora" : "Up Next"}
              </span>
              <img
                src={`${import.meta.env.BASE_URL}${img}`}
                alt={alt}
                loading="lazy"
              />
            </div>
            <div className="book-info">
              <div className="book-title">{title}</div>
              <div className="book-author">{author}</div>
            </div>
          </article>
        ))}
      </div>

      <section className="quote-section">
        <span className="quote-mark" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote>A beleza salvará o mundo.</blockquote>
        <cite>— Fiódor Dostoiévski</cite>
      </section>
    </main>
  );
}
