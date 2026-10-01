import { useState, useEffect, useCallback } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const reviews = [
  {
    capa: "Gutvoid_liminalshrines.png",
    album: "Liminal Shrines",
    artista: "Gutvoid",
    genero: "Death Metal",
    ano: "2026",
    label: "Profound Lore Records",
    data: "20 de março de 2026",
    rating: 5,
    blocos: [
      { tipo: "h", texto: "O Sol Eclipse e a Cascata de Bile" },
      { tipo: "p", texto: "Dessa ferida celeste não emana iluminação, mas um jorro violento de um dourado doentio e espesso, uma catarata de enxofre líquido ou bile cósmica que rasga o céu. O firmamento, tingido de tons ocres e cinzentos, está impregnado de poeira, fuligem e fragmentos de formas retorcidas que flutuam sem gravidade, como cinzas de uma criação que ardeu até o fim. Um sol pútrido, ou uma lua corrompida, é devorado por sua própria sombra, transformando o zênite em um ponto de fuga do sagrado. Ergue-se ali, uma estrutura de pedra bruta, escura e monolítica, semelhante a um altar profanado ou a um trono herético esculpido pelo próprio sofrimento. Uma multidão compacta de criaturas desfiguradas, onde crânios expostos, órbitas vazias e bocas escancaradas fundem-se em um único grito mudo e eterno." },
      { tipo: "p", texto: "Foi essa a minha sensação quando terminei de ouvir \"Liminal Shrines\" dos canadenses do Gutvoid. Uma das capas mais lindas de 2026 fez jus ao conteúdo. Mais um disco de Death Metal Talhado no Peso e no Sofrimento. \"Chasm of Displaced Souls\" tocou por dias a fio, eu gosto muito desse conceito de músicas de Death Metal com mais de 10 minutos (essa tem mais de 12 e não soa enjoativa). Eu poderia dissecar faixa por faixa aqui, mas não seria justo, pois a audição é obrigatória e exige repetição." },
    ],
    lineup: [
      { nome: "Brendan Dean", papel: "Guitars, Vocals" },
      { nome: "Daniel Bonofiglio", papel: "Guitars" },
      { nome: "Justin Boehm", papel: "Bass" },
      { nome: "D. W. Lee", papel: "Drums" },
    ],
    links: [
      { label: "Metal-Archives", url: "https://www.metal-archives.com/bands/Gutvoid/3540459681" },
      { label: "Bandcamp", url: "https://gutvoid.bandcamp.com/album/liminal-shrines" },
      { label: "Instagram", url: "https://www.instagram.com/gutvoid/" },
    ],
  },
  {
    capa: "Lago.png",
    album: "Vigil",
    artista: "Lago",
    genero: "Death Metal",
    ano: "2026",
    label: "Everlasting Spew Records",
    data: "8 de maio de 2026",
    rating: 4.5,
    paragrafos: [
      "Quando olhei essa capa, vi que o nome da banda era LAGO. Imaginei que fosse uma dessas bandas de Post-Black Metal, não poderia estar mais enganado... A capa parece pintada não com tinta, mas com o resíduo de alguma vigília interminável. Eu olho para ela como quem desperta de uma febre e encontra o quarto ainda respirando no escuro. Se Dostoiévski estivesse diante dessa imagem, tremendo, convulsionando como diante do Cristo Morto de Holbein, talvez fosse justamente nelas que seu olhar se fixasse, porque ali está a pergunta, a única pergunta verdadeira, a pergunta que destrói sistemas filosóficos, igrejas, impérios e explicações: ali estão as crianças. Há algo tão terrível nelas, porque não carregam a violência do horror explícito; carregam algo muito pior: carregam a inocência sobrevivendo onde não deveriam sobreviver.",
      'Lago soa exatamente assim, ossos se dissolvendo em água, caminhando de mãos dadas com uma serenidade que se torna obscena. O Death Metal que carrega o peso da existência, riffs e levadas que avançam os sacerdotes do fracasso perante a luz divina. "Behold, Ruin" carrega o céu, o manto e a matéria da ausência. O ruído soa como a matéria da imagem vacila entre a névoa e a carne. É extremamente gratificante acompanhar essa procissão, cujo fundo é uma muralha de cinzas líquidas. Entre a aparição e o apodrecimento surge "Fodder" que também foi o single desse release incrível. As vestes negras descem sobre seus corpos como pedaços da própria carne, uma força na natureza mórbida que nos força a olhar, independente do quão repugnante for o cenário. Um pouco mais adiante "Initiation Rite" resgata aquela sensação de "isso soa como algo muito bom que eu já ouvi", não como uma copia, e sim como uma influência foda de Morbid Angel em "Summoning Redemption". Esse disco sem dúvida figurará entre meus AOTY. Death Metal com dissonâncias sem exageros, solos memoráveis, vocais cavernosos e bateria pesadíssima com blasts precisos na hora certa. Mais um lançamento da incansável Everlasting Spew Recs.',
    ],
    lineup: [
      { nome: "Garrett Thomas", papel: "Bass, Screams" },
      { nome: "Cole Jacobsen", papel: "Guitars, Growls" },
      { nome: "Brian Miller", papel: "Drums" },
      { nome: "Gus Barr", papel: "Guitars (lead)" },
    ],
    links: [
      {
        label: "Metal-Archives",
        url: "https://www.metal-archives.com/bands/Lago/3540317081",
      },
      { label: "Instagram", url: "https://www.instagram.com/lagometalaz/" },
    ],
  },
  {
    capa: "malignant.png",
    album: "Where All of Worth Comes to Wither",
    artista: "Malignant Aura",
    genero: "Death/Doom Metal",
    ano: "2026",
    data: "Março de 2026",
    rating: 4,
    blocos: [
      { tipo: "p", texto: "Esse disco era meu AOTY até chegar o disco do Lago. Essa porra saiu logo em Março junto com o Gutvoid que é outro petardo que consta na lista fétida deste que vos profere esse manuscrito digital. Mas rapaIS, Paulinho Giárdia AKA Paolo Girardi não perde um trampo, será que ele cobra barato assim? O trampo dele na minha opinião como artista é incrível, mas porra, TODAS AS BANDAS DE DEATH METAL HOJE TÊM UM TRAMPO DELE. Não que isso seja algo negativo, mas parece tudo uma linha de fábrica, sei lá. Ainda resenharei o Ordh e o Scordatura e LÁ, capas do Paulinho Giárdia. Ok, Rant completed." },
      { tipo: "p", texto: "Mas vamos falar do disco dessa Aura Maligna. Um afresco de desespero absoluto. Funcionando como uma representação visual do niilismo, onde não há espaço para a salvação; há apenas a transição dolorosa da matéria viva para o esquecimento eterno. No coração da música, ergue-se uma coluna grotesca e ascendente de corpos contorcidos. É uma massa amorfa de carne pálida, espectros e esqueletos que parecem ser sugados em direção a um céu sulfúrico." },
      { tipo: "h", texto: "Uma Necrópole Esquecida" },
      { tipo: "p", texto: "A paisagem se estende em um cemitério apocalíptico e caótico. Cruzes tortas e lápides decrépitas emergem de uma névoa doentia e radioativa, pintada em tons de desdém. Entre os túmulos, figuras esqueléticas se desintegram, reforçando a atmosfera de uma terra devastada onde a própria morte já não encontra repouso." },
      { tipo: "h", texto: "A Morte Atmosférica, a Frieza do Vazio" },
      { tipo: "p", texto: "Azuis gélidos, cinzas profundos e sombras impenetráveis, evocando a solidão do túmulo. A névoa cobre tudo, a respiração dos mortos dos gases da putrefação." },
      { tipo: "p", texto: "Ela sobe lentamente, envolvendo a montanha de carne como um incenso blasfemo oferecido a um deus que jamais responderá. Dentro dessa fumaça surgem rostos incompletos, caveiras translúcidas, sombras que parecem formar-se apenas para desfazer-se no instante seguinte. Cada rosto incorporado àquela massa sugere que o horror não veio de fora da humanidade; nasceu dela, alimentou-se dela e finalmente assumiu sua forma definitiva. A monstruosidade não destruiu o homem. Apenas revelou aquilo que permanecia oculto sob a pele." },
      { tipo: "p", texto: "Enquanto isso tocam os últimos acordes de \"Abhorrent Path to Providence\". O Death Metal venceu mais um dia, na sujeira e no oculto. Para celebrar as sombras que nos cercam diariamente. Sou Particularmente muito fã da cena Australiana. Vide Convulsing, Altars, Ignivomous para citar alguns nomes excelentes. O Malignant Aura não é só mais uma. Death/Doom belíssimo que traz consigo toda a beleza e elegância do gênero." },
    ],
    lineup: [
      { nome: "Pete Robertson", papel: "Drums (2018-present)" },
      { nome: "Chris", papel: "Guitars (2018-present)" },
      { nome: "Tim Smith", papel: "Vocals (2018-present)" },
      { nome: "Jonathan Ennis", papel: "Bass (2019-present)" },
    ],
    links: [
      { label: "Metal-Archives", url: "https://www.metal-archives.com/bands/Malignant_Aura/3540492020" },
      { label: "Bandcamp", url: "https://malignant-aura.bandcamp.com/album/where-all-of-worth-comes-to-wither" },
      { label: "Instagram", url: "https://www.instagram.com/malignant_aura/" },
    ],
  },
];

function estrelas(rating) {
  const cheias = Math.floor(rating);
  const meia = rating - cheias >= 0.5;
  return "★".repeat(cheias) + (meia ? "½" : "");
}

const ExternalIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17l9.2-9.2M17 17V7H7" />
  </svg>
);

export default function Reviews() {
  const gridRef = useScrollReveal(".corrente-card", 120);
  const [aberto, setAberto] = useState(null);

  const abrir = (review) => {
    setAberto(review);
  };

  const fechar = useCallback(() => {
    setAberto(null);
  }, []);

  // Lock page scroll while the modal is open. Driven by state so the cleanup
  // runs on unmount too, never stranding body scroll hidden.
  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e) => {
      if (e.key === "Escape") fechar();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aberto, fechar]);

  return (
    <main>
      <div
        className="reviews-bg"
        aria-hidden="true"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}Goya.png)` }}
      />
      <div className="reviews-gradient" aria-hidden="true" />
      <section className="hero-section">
        <h2>Reviews</h2>
        <div className="divider" />
        <p className="subtitle">Reviewing Meus AOTY.</p>
      </section>

      {reviews.length === 0 ? (
        <p style={{ textAlign: "center", color: "var(--text-dim)" }}>
          Em breve, as primeiras resenhas.
        </p>
      ) : (
        <div className="corrente-grid" ref={gridRef}>
          {reviews.map((review) => (
            <article
              className="corrente-card"
              key={review.album}
              onClick={() => abrir(review)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  abrir(review);
                }
              }}
            >
              <div className="corrente-img-wrap">
                <img
                  src={`${import.meta.env.BASE_URL}${review.capa}`}
                  alt={`${review.artista} — ${review.album}`}
                  loading="lazy"
                />
              </div>
              <div className="corrente-caption">
                <div className="corrente-titulo">{review.album}</div>
                <span className="selo">{review.genero}</span>
                <span className="review-rating">
                  {estrelas(review.rating)}
                  <span className="review-rating-num">
                    {review.rating.toString().replace(".", ",")}/5
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {aberto && (
        <div
          className="text-modal active"
          onClick={(e) => {
            if (e.target === e.currentTarget) fechar();
          }}
        >
          <button
            className="lightbox-close"
            aria-label="Fechar"
            onClick={fechar}
          >
            &times;
          </button>
          <article className="text-modal-panel">
            <div className="text-modal-header">
              <span className="conto-titulo">{aberto.album}</span>
              <div className="review-modal-meta">
                <span className="review-modal-artista">{aberto.artista}</span>
                <span className="review-modal-label">
                  {aberto.label ? `${aberto.label} · ${aberto.ano}` : aberto.ano}
                </span>
              </div>
            </div>

            <div className="conto-corpo">
              {aberto.blocos
                ? aberto.blocos.map((bloco, i) => {
                    if (bloco.tipo === "h")
                      return <h4 className="conto-subtitulo" key={i}>{bloco.texto}</h4>;
                    if (bloco.tipo === "citacao")
                      return <blockquote className="conto-citacao" key={i}>{bloco.texto}</blockquote>;
                    return <p key={i}>{bloco.texto}</p>;
                  })
                : aberto.paragrafos.map((p, i) => <p key={i}>{p}</p>)}
            </div>

            {(aberto.lineup?.length || aberto.links?.length) && (
              <div className="review-extras">
                {aberto.lineup?.length > 0 && (
                  <div className="review-block">
                    <h4 className="review-block-title">Lineup</h4>
                    <ul className="review-lineup">
                      {aberto.lineup.map((m) => (
                        <li key={m.nome}>
                          <span className="lineup-nome">{m.nome}</span>
                          <span className="lineup-papel">{m.papel}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {aberto.links?.length > 0 && (
                  <div className="review-block">
                    <h4 className="review-block-title">Links</h4>
                    <div className="review-links">
                      {aberto.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-link"
                        >
                          {l.label}
                          <ExternalIcon />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </article>
        </div>
      )}
    </main>
  );
}
