 import { useEffect, useState } from "react";
import { API_URL } from "../api"; 

  export type Item = {
    id: number;
    comodo: string;
    nome: string;
    preco: number;
    status: string;
    link: string;
    imagem: string;
  };
  const ICONES: Record<string, string> = {
    cozinha: "🍳",
    quarto: "🛏️",
    sala: "🛋️",
    banheiro: "🚿",
  };

  type ComodosProps = {
    ativo: string | null;
    onSelecionar: (comodo: string) => void;
    onAbrirPix: () => void;
  };

  export function Comodos({ ativo, onSelecionar, onAbrirPix }: ComodosProps) {
    const [itens, setItens] = useState<Item[]>([]);

    useEffect(() => {
      fetch(`${API_URL}/itens`)
        .then((res) => res.json())
        .then((data) => setItens(data));
    }, []);

    const comodos = [...new Set(itens.map((item) => item.comodo))];
    function handleClick(comodo: string) {
      onSelecionar(comodo);
    }

    return (
      <>
        <div className="mobile-tabs-wrap">
          <nav className="mobile-tabs" aria-label="Cômodos">
            {comodos.map((comodo) => (
              <button
                key={comodo}
                type="button"
                className={`mobile-tabs__chip ${comodo === ativo ? "mobile-tabs__chip--ativo" : ""}`}
                onClick={() => handleClick(comodo)}
              >
                {ICONES[comodo]} {comodo}
              </button>
            ))}
          </nav>
          <span className="mobile-tabs__arrow" aria-hidden="true">
            &#10132;
          </span>
        </div>

        <div
          className={`mobile-pix-card ${ativo ? "escondido" : ""}`}
          onClick={onAbrirPix}
        >
          <h2 className="room-card__name">Cartão Presente</h2>
          <p className="room-card__count">Presente financeiro</p>
        </div>
        <div className="room-grid">
          <div className="room-card" onClick={onAbrirPix}>
            <h3 className="room-card__name">Cartão Presente</h3>
            <p className="room-card__count">Presente financeiro</p>
          </div>
          {comodos.map((comodo) => {
            const doComodo = itens.filter((item) => item.comodo === comodo);
            const comprados = doComodo.filter(
              (item) => item.status === "comprado",
            ).length;
            const percentual = Math.round((comprados / doComodo.length) * 100);

            return (
              <div
                key={comodo}
                className={`room-card ${comodo === ativo ? "room-card--done" : ""}`}
                onClick={() => handleClick(comodo)}
              >
                <h3 className="room-card__name">
                  {ICONES[comodo]} {comodo}
                </h3>
                <p className="room-card__count">
                  {comprados}/{doComodo.length} itens
                </p>
                <div className="dim dim--card">
                  <div className="dim__track">
                    <div
                      className="dim__fill"
                      style={{ width: `${percentual}%` }}
                    ></div>
                  </div>
                  <span className="dim__value dim__value--sm">{percentual}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }
