import { useState, useEffect, useCallback } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const obras = [
  {
    src: "andrea.jpg",
    titulo: "O Triunfo da Morte",
    artista: "Andrea Orcagna",
  },
  {
    src: "head.jpg",
    titulo: "Bell of Huesca",
    artista: "José Casado del Alisal",
  },
  {
    src: "cruciform.jpg",
    titulo: "Opisthotonus Cruciform",
    artista: "Charles Bell",
  },
  {
    src: "faustian.png",
    titulo: "Faust and Mephistopheles, 1908",
    artista: "Gaston Cervelli",
  },
  {
    src: "erasing.jpeg",
    titulo: "Death on a Pale Horse",
    artista: "Joseph Mallord William Turner, c. 1825–30",
  },
  {
    src: "bosch.jpg",
    titulo: "Christ's Descent into Hell",
    artista: "Hieronymus Bosch",
  },
  {
    src: "ejnar.png",
    titulo: "Og i hans øjne så jeg døden",
    artista: "Ejnar Nielsen",
  },
  {
    src: "bruegel_triumph.jpg",
    titulo: "The Triumph of Death",
    artista: "Pieter Bruegel",
  },
  { src: "madmeg.jpg", titulo: "Mad Meg", artista: "Pieter Bruegel" },
  {
    src: "anatomy_lesson.jpg",
    titulo: "The anatomy lesson of Dr. Joan Deijman",
    artista: "Rembrandt",
  },
  {
    src: "Georges Chicotot  Professor Poirier with a dissected cadaver  1886.png",
    titulo: "Professor Poirier with a Dissected Cadaver",
    artista: "Georges Chicotot",
  },
  {
    src: "Goya.png",
    titulo: "Saturn Devouring His Son, circa 1823",
    artista: "Francisco Goya",
  },
  {
    src: "TheAudience_JamesHoff.png",
    titulo: "The Audience",
    artista: "James Hoff",
  },
  {
    src: "BlossomOfPain_Munch.png",
    titulo: "The Blossom of Pain",
    artista: "Edvard Munch",
  },
  {
    src: "PalmOfPeace_JosefMandl.png",
    titulo: "The Palm of Peace",
    artista: "Josef Mandl",
  },
  {
    src: "Marian.png",
    titulo: "Śmierć każdego ułagodzi",
    artista: "Marian Wawrzeniecki",
  },
  {
    src: "Witold.jpeg",
    titulo: "Spadająca Gwiazda",
    artista: "Witold Pruszkowski",
  },
  {
    src: "witches.jpg",
    titulo: "Vuelo de Brujas",
    artista: "Francisco Goya",
  },
  {
    src: "virgil.png",
    titulo: "The Barque of Dante (Dante and Virgil in the Underworld), 1822",
    artista: "Eugène Delacroix",
  },
  {
    src: "deluge.png",
    titulo: "The Deluge, 1834",
    artista: "John Martin",
  },
  {
    src: "anthony.png",
    titulo: "The Temptation of St. Anthony (detail)",
    artista: "Hieronymus Bosch",
  },
  {
    src: "Heads of Torture Victims (study for The Raft of the Medusa.png",
    titulo: "Heads of Torture Victims (study for The Raft of the Medusa)",
    artista: "Théodore Géricault",
  },
  {
    src: "Ivan the Terrible and his son Ivan.png",
    titulo: "Ivan the Terrible and His Son Ivan, 1885",
    artista: "Ilya Repin",
  },
  {
    src: "Ta Bouche Jokanaan.png",
    titulo: "«J'ai baisé ta bouche, Iokanaan»",
    artista: "Takato Yamamoto",
  },
  {
    src: "Yoshi tomigoro.png",
    titulo: "Yoshi Tomigoro",
    artista: "Tsukioka Yoshitoshi",
  },
  {
    src: "JanVanNeck.png",
    titulo: "The Anatomy Lesson of Dr. Frederick Ruysch (Sr.), 1683",
    artista: "Jan van Neck",
  },
];

export default function Galeria() {
  const [lightbox, setLightbox] = useState(null);
  const gridRef = useScrollReveal(".obra", 120);

  const openLightbox = (obra) => {
    setLightbox(obra);
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  // Lock page scroll while the lightbox is open. Driven by state so the
  // cleanup runs on unmount too, never stranding body scroll hidden.
  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox]);

  return (
    <main style={{ maxWidth: "1100px" }}>
      <div
        className="galeria-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}faces.jpg)`,
        }}
      />
      <div className="galeria-gradient" aria-hidden="true" />
      <section className="hero-section">
        <h2>Galeria Clássica</h2>
        <div className="divider" />
        <p className="subtitle">Minhas Obras Favoritas.</p>
      </section>

      <div className="galeria-grid" ref={gridRef}>
        {obras.map(({ src, titulo, artista }) => (
          <article
            className="obra"
            key={src}
            onClick={() => openLightbox({ src, titulo, artista })}
          >
            <div className="obra-img-wrap">
              <img
                src={`${import.meta.env.BASE_URL}${src}`}
                alt={titulo}
                loading="lazy"
              />
            </div>
            <div className="obra-caption">
              <div className="obra-titulo">{titulo}</div>
              <div className="obra-artista">{artista}</div>
            </div>
          </article>
        ))}
      </div>

      {lightbox && (
        <div
          className="lightbox active"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            className="lightbox-close"
            aria-label="Fechar"
            onClick={closeLightbox}
          >
            &times;
          </button>
          <img
            src={`${import.meta.env.BASE_URL}${lightbox.src}`}
            alt={lightbox.titulo}
          />
          <div className="lightbox-caption">
            <div className="lightbox-titulo">{lightbox.titulo}</div>
            <div className="lightbox-artista">{lightbox.artista}</div>
          </div>
        </div>
      )}
    </main>
  );
}
