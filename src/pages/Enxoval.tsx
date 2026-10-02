import { useState } from "react";

import Hero from "../components/Hero";
import { Comodos } from "../components/Comodos";
import { ItensVitrine } from "../components/ItensVitrine";
import { PixModal } from "../components/PixModal";

export function Enxoval() {
  const [comodoAtivo, setComodoAtivo] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
const [pixAberto, setPixAberto] = useState(false);
   
  return (
    <div>
      <Hero />
      <main className="rooms">
        <div className="rooms-search">
          <span className="rooms-search__icon" aria-hidden="true">🔍</span>
          <input
            type="text"
            className="rooms-search__input"
            placeholder="Buscar item..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <hr />
        <p className="section-eyebrow">escolha um cômodo para nos presentear</p>
        <hr />
              <Comodos
          ativo={comodoAtivo}
          onSelecionar={setComodoAtivo}
          onAbrirPix={() => setPixAberto(true)}
        />
              {comodoAtivo && (
          <button
            className="comodo-section__voltar"
            onClick={() => setComodoAtivo(null)}
          >
            &larr; Voltar
          </button>
        )}
        {comodoAtivo && <ItensVitrine comodo={comodoAtivo} busca={busca} />}
      </main>
      <PixModal aberto={pixAberto} onFechar={() => setPixAberto(false)} />
      <footer className="site-footer">
        <p>Feito com carinho para o começo da nossa casa. 🏠</p>
      </footer>
    </div>
  );
}
