import { useState, useEffect } from "react";
import type { Item } from "./Comodos";
import { API_URL } from "../api";

type ItensVitrineProps = {
  comodo: string;
  busca?: string;
};

function logoDaLoja(link: string) {
  if (link.includes("mercadoli") || link.includes("meli.la"))
    return "/logos/mercadolivre.png";
  if (link.includes("magalu") || link.includes("magazine"))
    return "/logos/magalu.png";
  if (link.includes("shopee") || link.includes("shp.ee"))
    return "/logos/shopee.png";
  if (link.includes("shein")) return "/logos/shein.png";
  return null;
}

export function ItensVitrine({ comodo, busca = "" }: ItensVitrineProps) {
  const [itens, setItens] = useState<Item[]>([]);
  const [selecionado, setSelecionado] = useState<Item | null>(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [nome, setNome] = useState("");
  const [parentesco, setParentesco] = useState("");
  const [email, setEmail] = useState("");
  const [acao, setAcao] = useState<"cancelar" | "comprei" | null>(null);
  const [emailCancelar, setEmailCancelar] = useState("");

  function buscarItens() {
    fetch(`${API_URL}/itens/${comodo}`)
      .then((res) => res.json())
      .then((data) => setItens(data));
  }

  useEffect(() => {
    fetch(`${API_URL}/itens/${comodo}`)
      .then((res) => res.json())
      .then((data) => setItens(data));
  }, [comodo]);

  useEffect(() => {
    function aoApertarTecla(e: KeyboardEvent) {
      if (e.key === "Escape") setSelecionado(null);
    }
    window.addEventListener("keydown", aoApertarTecla);
    return () => window.removeEventListener("keydown", aoApertarTecla);
  }, []);

  function abrirItem(item: Item) {
    setSelecionado(item);
    setMostrarForm(false);
    setNome("");
    setParentesco("");
    setEmail("");
    setAcao(null);
    setEmailCancelar("");
  }
  async function confirmarReserva() {
    if (!selecionado) return;

    const res = await fetch(`${API_URL}/itens/${selecionado.id}/reservar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reservado_por: nome,
        parentesco,
        contato_email: email,
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.erro || "Não foi possível reservar");
      return;
    }

    setSelecionado(null);
    buscarItens();
  }

  async function cancelarReserva() {
    if (!selecionado) return;

    const res = await fetch(`${API_URL}/itens/${selecionado.id}/cancelar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contato_email: emailCancelar }),
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.erro || "Não foi possível cancelar");
      return;
    }

    setSelecionado(null);
    buscarItens();
  }

  async function jaComprei() {
    if (!selecionado) return;

    const res = await fetch(`${API_URL}/itens/${selecionado.id}/comprei`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contato_email: emailCancelar }),
    });

    if (!res.ok) {
      const data = await res.json();
      alert(data.erro || "Não foi possível confirmar a compra");
      return;
    }

    setSelecionado(null);
    buscarItens();
  }
  const logo = selecionado ? logoDaLoja(selecionado.link) : null;

  const itensFiltrados = itens.filter((item) =>
    item.nome.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <div className="vitrine">
      <div className="comodo-itens">
        {itensFiltrados.map((item) => (
          <div
            key={item.id}
            className="comodo-item-mini"
            data-status={item.status}
            onClick={() => abrirItem(item)}
          >
            <div className="comodo-item-mini__foto">
              <img src={item.imagem} alt={item.nome} />
            </div>
            <span className="comodo-item-mini__status">{item.status}</span>
            <p className="comodo-item-mini__nome">{item.nome}</p>
            <hr className="comodo-item-mini__divisor" />
            <p className="comodo-item-mini__valfor">
              R$ {item.preco.toFixed(2)}
              <span className="preco-aviso">(*Preço sujeito a alteração)</span>
            </p>
          </div>
        ))}
      </div>

      {selecionado && (
        <div
          className="item-detalhe-modal aberto"
          onClick={() => setSelecionado(null)}
        >
          <div
            className="item-detalhe__box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="item-detalhe__fechar"
              onClick={() => setSelecionado(null)}
            >
              ×
            </button>

            <span
              className={`item-detalhe__status item-detalhe__status--${selecionado.status}`}
            >
              {selecionado.status}
            </span>

            <div className="item-detalhe__foto">
              <img src={selecionado.imagem} alt={selecionado.nome} />
            </div>

            <h3 className="item-detalhe__nome">{selecionado.nome}</h3>
            <hr className="item-detalhe__divisor" />
            <p className="item-detalhe__valor">
              R$ {selecionado.preco.toFixed(2)}
              <span className="preco-aviso">
                Preço sujeito a alteração. Consulte o valor no site da loja.
              </span>
            </p>

            <div className="item-detalhe__acoes">
              {selecionado.status === "reservado" && !acao && (
                <>
                  <button
                    className="item-detalhe__btn item-detalhe__btn--reservar"
                    onClick={() => setAcao("comprei")}
                  >
                    Já comprei
                  </button>
                  <button
                    className="item-detalhe__btn item-detalhe__btn--reservar"
                    onClick={() => setAcao("cancelar")}
                  >
                    Cancelar reserva
                  </button>
                </>
              )}

              <a
                className="item-detalhe__btn item-detalhe__btn--link"
                href={selecionado.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {logo && (
                  <img className="item-detalhe__btn-logo" src={logo} alt="" />
                )}
                Ver no site
              </a>

              {selecionado.status === "disponivel" && !mostrarForm && (
                <button
                  className="item-detalhe__btn item-detalhe__btn--reservar"
                  onClick={() => setMostrarForm(true)}
                >
                  Reservar
                </button>
              )}
            </div>

            {acao && (
              <div className="form-reserva">
                <input
                  placeholder="E-mail usado na reserva"
                  value={emailCancelar}
                  onChange={(e) => setEmailCancelar(e.target.value)}
                />
                <button
                  onClick={acao === "comprei" ? jaComprei : cancelarReserva}
                >
                  {acao === "comprei"
                    ? "Confirmar compra"
                    : "Confirmar cancelamento"}
                </button>
              </div>
            )}

            {mostrarForm && (
              <div className="form-reserva">
                <input
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
                <select
                  value={parentesco}
                  onChange={(e) => setParentesco(e.target.value)}
                >
                  <option value="">Grau de parentesco</option>
                  <option value="Família">Família</option>
                  <option value="Amigo">Amigo</option>
                </select>
                <input
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={confirmarReserva}>Confirmar reserva</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
