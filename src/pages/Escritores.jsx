import { useScrollReveal } from "../hooks/useScrollReveal";

const writers = [
  {
    img: "Fiodor.jpg",
    alt: "Fiódor Dostoiévski",
    name: "Fiódor Dostoiévski",
    nation: "Rússia",
    bio: "Romancista do século XIX cuja obra mergulha nas profundezas da psicologia humana, da fé e do sofrimento. Em livros como Crime e Castigo e Os Irmãos Karamázov, explorou com intensidade inigualável a culpa, a redenção e a condição humana.",
  },
  {
    img: "bulgakov.jpg",
    alt: "Mikhail Bulgákov",
    name: "Mikhail Bulgákov",
    nation: "Ucrânia",
    bio: "Escritor e dramaturgo que viveu sob a censura soviética e transformou essa tensão em arte. O Mestre e Margarida, seu romance mais célebre, mistura sátira política, fantástico e reflexões sobre o bem e o mal com rara maestria.",
  },
  {
    img: "vassili.png",
    alt: "Vassili Grossman",
    name: "Vassili Grossman",
    nation: "Ucrânia",
    bio: "Jornalista e escritor que cobriu a Segunda Guerra Mundial nas linhas de frente soviéticas. Vida e Destino, seu opus magnum censurado pelo regime, é considerado o Tolstói do século XX pela grandiosidade épica e humanidade profunda.",
  },
  {
    img: "Svetlana.png",
    alt: "Svetlana Alexijevich",
    name: "Svetlana Alexijevich",
    nation: "Belarus",
    bio: "Jornalista e escritora laureada com o Nobel de Literatura em 2015. Seu trabalho coleta vozes de sobreviventes de guerras, Chernobyl e o colapso soviético, criando uma literatura documental de rara força emocional.",
  },
  {
    img: "Ana_Claudia.jpg",
    alt: "Ana Claudia Quintana Arantes",
    name: "Ana Claudia Quintana Arantes",
    nation: "Brasil",
    bio: "Médica paliativista e escritora brasileira que dedicou sua carreira a transformar a forma como a sociedade enfrenta a morte. Em A Morte é um Dia que Vale a Pena Viver, propõe uma visão humanizada e serena sobre o fim da vida.",
  },
  {
    img: "Krasznahorkai_Laszlo_portrait.jpg",
    alt: "László Krasznahorkai",
    name: "László Krasznahorkai",
    nation: "Hungria",
    bio: "Romancista húngaro conhecido por suas frases longas e prosa hipnótica que capturam o declínio, o absurdo e a beleza melancólica do mundo. Vencedor do Man Booker International Prize, é uma voz singular da literatura europeia contemporânea. Nobel 2025",
  },
  {
    img: "marcelo_viana.png",
    alt: "Marcelo Viana",
    name: "Marcelo Viana",
    nation: "Brasil",
    bio: "Matemático e divulgador científico brasileiro, diretor do IMPA. Com uma habilidade rara de tornar a matemática acessível e apaixonante, seus livros e palestras aproximam o grande público da beleza e da lógica dos números.",
  },
  {
    img: "Lev_Tolstoi.png",
    alt: "Lev Nikoláievitch Tolstói",
    name: "Lev Nikoláievitch Tolstói",
    nation: "Rússia",
    bio: "Um dos maiores romancistas de todos os tempos, autor de Guerra e Paz e Anna Kariênina. Sua obra abrange não apenas a grandiosidade histórica e social da Rússia, mas também questões filosóficas profundas sobre moral, espiritualidade e o sentido da vida.",
  },
  {
    img: "Mary_Roach.png",
    alt: "Mary Roach",
    name: "Mary Roach",
    nation: "Estados Unidos",
    bio: "Escritora de não-ficção científica célebre por abordar temas tabu — cadáveres, sexo, digestão, guerra — com humor inteligente e rigorosa pesquisa jornalística. Seus livros tornam a ciência irresistivelmente curiosa e acessível.",
  },
  {
    img: "carolina.png",
    alt: "Carolina Maria de Jesus",
    name: "Carolina Maria de Jesus",
    nation: "Brasil",
    bio: "Escritora, catadora e poeta nascida em Sacramento (MG) que registrou em diários a dura realidade da favela do Canindé, em São Paulo. Quarto de Despejo, publicado em 1960, tornou-se um documento histórico e literário de resistência e dignidade.",
  },
  {
    img: "nonada.png",
    alt: "João Guimarães Rosa",
    name: "João Guimarães Rosa",
    nation: "Brasil",
    bio: "Médico e diplomata mineiro que revolucionou a língua portuguesa com uma prosa densa, musical e repleta de neologismos. Em Grande Sertão: Veredas, transforma o sertão em palco de questões universais sobre o bem, o mal e o destino.",
  },
  {
    img: "Sarabago.png",
    alt: "José Saramago",
    name: "José Saramago",
    nation: "Portugal",
    bio: "Romancista português laureado com o Nobel de Literatura em 1998, conhecido pela prosa de pontuação própria, sem travessões nem pausas convencionais. Em Ensaio sobre a Cegueira e Memórias do Convento, usa a parábola e a ironia para desmontar o poder, a fé e a fragilidade das instituições humanas.",
  },
];

export default function Escritores() {
  const gridRef = useScrollReveal(".writer-card", 120);

  return (
    <main>
      <div
        className="escritores-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}eyes.jpg)`,
        }}
      />
      <div className="escritores-gradient" aria-hidden="true" />
      <section className="hero-section">
        <h2>Autores Lidos Recentemente</h2>
        <div className="divider" />
        <p className="subtitle">Manos Que li Recentemente.</p>
      </section>

      <div className="writers-grid" ref={gridRef}>
        {writers.map(({ img, alt, name, nation, bio }) => (
          <article className="writer-card" key={name}>
            <div className="writer-portrait">
              <span className="nation-badge">{nation}</span>
              <img
                src={`${import.meta.env.BASE_URL}${img}`}
                alt={alt}
                loading="lazy"
              />
            </div>
            <div className="writer-info">
              <div className="writer-name">{name}</div>
              <p className="writer-bio">{bio}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
