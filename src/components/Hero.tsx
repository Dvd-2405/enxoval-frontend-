import { useState } from "react";
import heroImg from "../assets/hero.jpg";

const modulos = import.meta.glob("../assets/fotos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const fotos = Object.values(modulos) as string[];

export default function Hero() {
  const [slideAtual, setSlideAtual] = useState(0);
  const total = fotos.length + 1;

  function mudar(direcao: number) {
    setSlideAtual((atual) => (atual + direcao + total) % total);
  }

  return (
    <header className="hero">
      <div className="hero-carrossel">
        <div
          className="slides"
          style={{ transform: `translateX(-${slideAtual * 100}%)` }}
        >
          <div className="slide slide--welcome">
            <div className="hero__inner">
              <img className="hero__logo" src={heroImg} alt="Logo do casal" />
            </div>
          </div>
      {fotos.map((url) => (
            <div
              key={url}
              className="slide"
              style={{ backgroundImage: `url('${url}')` }}
            >
            </div>
          ))}
        </div>

        <button
          className="nav-btn prev"
          onClick={() => mudar(-1)}
          aria-label="Foto anterior"
        >
          &#10094;
        </button>
        <button
          className="nav-btn next"
          onClick={() => mudar(1)}
          aria-label="Próxima foto"
        >
          &#10095;
        </button>

        <div className="dots">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              className={"dot" + (i === slideAtual ? " active" : "")}
              onClick={() => setSlideAtual(i)}
              aria-label={`Ir para o slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </header>
  );
}