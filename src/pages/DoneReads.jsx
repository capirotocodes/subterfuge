import { Link, Navigate, useParams } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

const books2026 = [
  {
    img: "faithful.jpg",
    alt: "Capa - The Faithful Executioner",
    title: "The Faithful Executioner",
    author: "Joel F. Harrington",
    synopsis: "A história de Franz Schmidt, carrasco de Nuremberg no século XVI, reconstruída a partir de seu diário pessoal. Um retrato fascinante sobre justiça, violência e a consciência de um homem que matava por dever do Estado.",
  },
  {
    img: "crime_castigo.jpg",
    alt: "Capa - Crime e Castigo",
    title: "Crime e Castigo",
    author: "Fiódor Dostoiévski",
    synopsis: "Raskólnikov, um estudante empobrecido em São Petersburgo, comete um assassinato para provar uma teoria sobre homens extraordinários que estariam acima da moral comum. Dostoiévski mergulha na culpa corrosiva, no delírio e na busca por redenção, compondo um dos maiores estudos psicológicos da literatura.",
  },
  {
    img: "progprag.png",
    alt: "Capa - O Programador Pragmático",
    title: "O Programador Pragmático",
    author: "Andrew Hunt, David Thomas",
    synopsis: "Um clássico sobre o ofício de programar, repleto de princípios práticos para escrever código melhor, automatizar tarefas e evoluir como desenvolvedor. Mais que técnicas, propõe uma postura de responsabilidade e curiosidade contínua diante do código.",
  },
  {
    img: "brain.jpg",
    alt: "Capa - O cérebro no mundo digital",
    title: "O Cérebro no Mundo Digital",
    author: "Maryanne Wolf",
    synopsis: "A neurocientista Maryanne Wolf investiga como a leitura profunda molda o cérebro e o que perdemos quando trocamos o livro pela tela. Um alerta apaixonado sobre empatia, pensamento crítico e o futuro da mente leitora.",
  },
  {
    img: "dogheart.jpg",
    alt: "Capa - Coração de Cachorro",
    title: "Coração de Cachorro e Outras Novelas",
    author: "Mikhail Bulgakov",
    synopsis: "Um cientista implanta órgãos humanos em um cachorro de rua e cria uma criatura grotesca. Bulgakov usa a sátira e o absurdo para criticar a engenharia social soviética com ironia afiada e humor perturbador.",
  },
  {
    img: "mocorongo.png",
    alt: "Capa - O Idiota",
    title: "O Idiota",
    author: "Fiódor Dostoiévski",
    synopsis: "O príncipe Míchkin retorna à Rússia após anos num sanatório suíço — bondoso e puro demais para o mundo. Dostoiévski explora o que acontece quando um homem genuinamente bom colide com uma sociedade movida por ambição e hipocrisia.",
  },
  {
    img: "mortais.jpg",
    alt: "Capa - Mortais",
    title: "Mortais",
    author: "Atul Gawande",
    synopsis: "O cirurgião Atul Gawande examina como a medicina moderna falha ao lidar com o envelhecimento e a morte. Com histórias reais e sensibilidade rara, questiona o que significa uma boa morte e como devemos cuidar dos que estão partindo.",
  },
  {
    img: "TheRoad.jpg",
    alt: "Capa - A estrada",
    title: "A estrada",
    author: "Vassili Grossman",
    synopsis: "Coletânea de contos que atravessam a brutalidade da Segunda Guerra e a vida cotidiana soviética. Grossman revela sua humanidade inconfundível ao dar voz a soldados, mulheres e povos esquecidos com uma prosa direta e devastadora.",
  },
  {
    img: "Morte_Dia.jpg",
    alt: "Capa - A morte é um dia que vale a pena viver",
    title: "A morte é um dia que vale a pena viver",
    author: "Ana Claudia Quintana Arantes",
    synopsis: "A médica paliativista propõe uma reflexão serena e corajosa sobre o fim da vida. Com casos reais e uma visão humanizada, convida o leitor a encarar a morte não como derrota, mas como parte essencial de uma vida bem vivida.",
  },
  {
    img: "viana.png",
    alt: "Capa - A Descoberta dos Números",
    title: "A Descoberta dos Números",
    author: "Marcelo Viana",
    synopsis: "O matemático Marcelo Viana narra a história dos números desde as primeiras civilizações até a matemática moderna. Uma viagem acessível e envolvente que revela a beleza e a lógica por trás da linguagem universal do universo.",
  },
  {
    img: "tolstoi.png",
    alt: "Capa - A Morte de Ivan Ilitch",
    title: "A Morte de Ivan Ilitch",
    author: "Leo Tolstoy",
    synopsis: "Ivan Ilitch é um juiz bem-sucedido que, ao adoecer gravemente, é forçado a confrontar o vazio de sua vida convencional. Uma novela curta e demolidora sobre a autenticidade, a solidão e o medo da morte.",
  },
  {
    img: "satantango.jpeg",
    alt: "Capa - Sátántangó",
    title: "Sátántangó",
    author: "Laszlo Krasznahorkai",
    synopsis: "Em uma aldeia rural húngara em colapso, habitantes aguardam a volta de um homem que pode ou não salvá-los. Krasznahorkai tece um romance hipnótico sobre decadência, ilusão e o ciclo eterno de esperança e traição.",
  },
  {
    img: "stiff.jpg",
    alt: "Capa - Stiff",
    title: "Stiff - The Curious Lives of Human Cadavers",
    author: "Mary Roach",
    synopsis: "Com humor irreverente e pesquisa rigorosa, Mary Roach explora o que acontece com nossos corpos após a morte — de doações à ciência a testes de impacto. Um livro surpreendentemente divertido sobre um tema que todos evitam.",
  },
  {
    img: "quarto.png",
    alt: "Capa - Quarto de Despejo",
    title: "Quarto de Despejo - Diário de uma Favelada",
    author: "Carolina Maria de Jesus",
    synopsis: "Os diários de Carolina Maria de Jesus registram a fome, a luta e a dignidade da vida na favela do Canindé nos anos 1950. Um documento histórico e literário de resistência escrito por uma mulher negra e pobre que nunca parou de sonhar.",
  },
  {
    img: "cleancode.jpg",
    alt: "Capa - Clean Code",
    title: "Clean Code",
    author: "Robert C. Martin",
    synopsis: "Uncle Bob transforma a escrita de código em questão de ofício e de ética profissional. Entre nomes significativos, funções pequenas e refatorações implacáveis, defende que código limpo não é luxo estético, mas responsabilidade com quem vai lê-lo depois.",
  },
  {
    img: "fogosangue.png",
    alt: "Capa - Entre Fogo e Sangue",
    title: "Entre Fogo e Sangue",
    author: "Christopher Buehlman",
    synopsis: "Na França de 1348, devastada pela Peste Negra, um cavaleiro desonrado e uma menina órfã atravessam um país onde os anjos caídos se ergueram contra o céu. Buehlman mistura horror medieval e fé em ruínas numa jornada tão brutal quanto luminosa.",
  },
  {
    img: "Algor.png",
    alt: "Capa - Entendendo Algoritmos",
    title: "Entendendo Algoritmos",
    author: "Aditya Y. Bhargava",
    synopsis: "Um guia ilustrado que desarma o medo em torno dos algoritmos clássicos — busca binária, ordenação, grafos, programação dinâmica. Bhargava troca o formalismo por desenhos e analogias, provando que a ciência da computação pode ser aprendida sem intimidação.",
  },
  {
    img: "vidaedestino.jpg",
    alt: "Capa - Vida e Destino",
    title: "Vida e Destino",
    author: "Vassili Grossman",
    synopsis: "Em torno do cerco de Stalingrado, Grossman entrelaça destinos de soldados, físicos, prisioneiros e burocratas para confrontar os dois totalitarismos do século. Censurado pelo regime soviético, é um épico tolstoiano sobre a teimosia da bondade anônima diante do Estado.",
  },
  {
    img: "dark_archive.png",
    alt: "Capa - Dark Archives",
    title: "Dark Archives",
    author: "Megan Rosenbloom",
    synopsis: "A bibliotecária e jornalista Megan Rosenbloom rastreia os livros encadernados em pele humana espalhados por bibliotecas e museus do mundo. Entre exames laboratoriais e arquivos médicos do século XIX, revela que o verdadeiro horror não está no objeto macabro, mas nos médicos que dispuseram dos corpos dos pobres sem jamais pedir licença.",
  },
  {
    img: "Saramago.jpg",
    alt: "Capa - O Conto da Ilha Desconhecida",
    title: "O Conto da Ilha Desconhecida",
    author: "José Saramago",
    synopsis: "Um homem bate à porta do rei para pedir um barco e sair em busca de uma ilha desconhecida, ainda que lhe garantam que todas as ilhas já foram descobertas. Em pouco mais de meia centena de páginas, Saramago constrói uma parábola sobre o desejo, a teimosia e a travessia que é preciso fazer para dentro de si mesmo.",
  },
  {
    img: "sovietmen.png",
    alt: "Capa - O Fim do Homem Soviético",
    title: "O Fim do Homem Soviético",
    author: "Svetlana Aleksiévitch",
    synopsis: "Por meio de centenas de depoimentos, Aleksiévitch reconstrói o que restou das pessoas após o colapso da União Soviética: a nostalgia, o ressentimento, a fome de dinheiro e a perda de um sentido coletivo. Um coro polifônico sobre um império que desmoronou por dentro de cada um.",
  },
  {
    img: "AboutDeath.png",
    alt: "Capa - Sobre a Morte e o Morrer",
    title: "Sobre a Morte e o Morrer",
    author: "Elisabeth Kübler-Ross",
    synopsis: "A partir de entrevistas com pacientes terminais, a psiquiatra Elisabeth Kübler-Ross descreve os estágios que atravessamos diante da morte — negação, raiva, barganha, depressão e aceitação. Uma obra pioneira que ensinou médicos e famílias a escutar quem está partindo.",
  },
  {
    img: "ProximaOnda.jpg",
    alt: "Capa - A Próxima Onda",
    title: "A Próxima Onda",
    author: "Mustafa Suleyman, Michael Bhaskar",
    synopsis: "Cofundador da DeepMind, Mustafa Suleyman argumenta que a inteligência artificial e a biologia sintética formam uma onda tecnológica sem precedentes, barata, difusa e impossível de deter. O livro encara o dilema da contenção: como impedir que essas ferramentas escapem ao controle sem cair na vigilância total.",
  },
  {
    img: "primolevi1.png",
    alt: "Capa - É Isto um Homem?",
    title: "É Isto um Homem?",
    author: "Primo Levi",
    synopsis: "Químico italiano deportado para Auschwitz em 1944, Primo Levi relata com precisão quase científica a engrenagem do campo e a lenta demolição do humano. Sem gritos nem ódio, seu testemunho pergunta o que resta de um homem quando tudo lhe é tirado — e se torna uma das obras essenciais do século XX.",
  },
  {
    img: "marceloviana2.png",
    alt: "Capa - Matemática para Seres Humanos (e Alguns Robôs)",
    title: "Matemática para Seres Humanos (e Alguns Robôs)",
    author: "Marcelo Viana",
    synopsis: "Marcelo Viana, diretor do IMPA, mostra que a matemática não está trancada nos livros didáticos, mas presente no cotidiano e nas máquinas que nos cercam. Com leveza e curiosidade, aproxima o leitor comum das ideias que movem tanto o raciocínio humano quanto o dos robôs.",
  },
  {
    img: "tradutor.png",
    alt: "Capa - O Tradutor Cleptomaníaco",
    title: "O Tradutor Cleptomaníaco",
    author: "Dezső Kosztolányi",
    synopsis: "Contos protagonizados por Kornél Esti, o duplo irônico do próprio Kosztolányi, que vagueia pela Budapeste do início do século XX entre o absurdo e a melancolia. No conto-título, um tradutor talentoso não resiste a surrupiar as joias, os castelos e as fortunas do romance que verte para o húngaro — um elogio bem-humorado à fidelidade e à traição de toda tradução.",
  },
  {
    img: "estaracordado.jpg",
    alt: "Capa - Quero Estar Acordado Quando Morrer",
    title: "Quero Estar Acordado Quando Morrer",
    author: "Atef Abu Saif",
    synopsis: "O escritor palestino Atef Abu Saif estava em Gaza, em visita à família com o filho, quando a guerra eclodiu em outubro de 2023. Seu diário registra, dia após dia, os bombardeios, a fome, os deslocamentos e as perdas, num testemunho íntimo e urgente sobre a vida sob cerco.",
  },
];

// Newest year first. The first entry is the current year, shown at #/leituras;
// older years live at #/leituras/<year>. To start a new year, create its list
// (e.g. books2027) and add { year: 2027, books: books2027 } at the top.
const readsByYear = [
  { year: 2027, books: [] }, // TEMPORARY preview — remove before committing
  { year: 2026, books: books2026 },
];

function countLabel(n) {
  return n === 1 ? "1 obra concluída" : `${n} obras concluídas`;
}

export default function DoneReads() {
  const { year: yearParam } = useParams();
  const current = readsByYear[0];
  const selected = yearParam
    ? readsByYear.find(({ year }) => String(year) === yearParam)
    : current;

  // Unknown year, or the current year typed explicitly: send to #/leituras.
  if (!selected || (yearParam && selected === current)) {
    return <Navigate to="/leituras" replace />;
  }

  // key forces a fresh mount per year so the scroll-reveal hook re-runs.
  return (
    <YearReads
      key={selected.year}
      year={selected.year}
      books={selected.books}
      isCurrent={selected === current}
    />
  );
}

function YearReads({ year, books, isCurrent }) {
  const gridRef = useScrollReveal(".book-card--done", 100);

  return (
    <main>
      <div
        className="donereads-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}lilith.jpg)`,
        }}
      />
      <div className="donereads-gradient" aria-hidden="true" />
      <section className="hero-section">
        <h2>Leituras Concluídas</h2>
        <div className="divider" />
        <p className="subtitle">
          Os livros que atravessaram o limiar em {year}.
        </p>
      </section>

      <div style={{ textAlign: "center" }}>
        <span className="count-badge">{countLabel(books.length)}</span>
      </div>

      <div className="book-grid" ref={gridRef}>
        {books.map(({ img, alt, title, author, synopsis }) => (
          <article className="book-card--done" key={title}>
            <div className="book-cover-wrap">
              <span className="status-badge--done">Lido ✓</span>
              <img
                src={`${import.meta.env.BASE_URL}${img}`}
                alt={alt}
                loading="lazy"
              />
            </div>
            <div className="book-info book-info--done">
              <div className="book-title">{title}</div>
              <div className="book-author">{author}</div>
              <p className="book-synopsis">{synopsis}</p>
            </div>
          </article>
        ))}
      </div>

      {readsByYear.length > 1 && (
        <nav className="year-archive" aria-label="Leituras por ano">
          <span className="year-archive-label">
            {isCurrent ? "Anos anteriores" : "Outros anos"}
          </span>
          {readsByYear.map(({ year: y }, i) =>
            y === year ? (
              <span key={y} className="year-archive-link" aria-current="page">
                {y}
              </span>
            ) : (
              <Link
                key={y}
                className="year-archive-link"
                to={i === 0 ? "/leituras" : `/leituras/${y}`}
              >
                {y}
              </Link>
            )
          )}
        </nav>
      )}
    </main>
  );
}
