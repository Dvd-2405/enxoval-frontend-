import { useState } from "react";
import { API_URL } from "../api";
import type { Item } from "../components/Comodos";

type ItemAdmin = Item & {
  reservado_por: string | null;
  parentesco: string | null;
  contato_email: string | null;
  data_reserva: string | null;
};

export function Admin() {
  const [chave, setChave] = useState("");
  const [logado, setLogado] = useState(false);
  const [itens, setItens] = useState<ItemAdmin[]>([]);
  const [filtro, setFiltro] = useState("todos");
  const [erro, setErro] = useState("");

  async function carregar() {
    try {
      const res = await fetch(`${API_URL}/admin/itens`, {
        headers: { "x-chave": chave },
      });
      if (!res.ok) {
        setErro("Chave inválida");
        setLogado(false);
        return;
      }
      setItens(await res.json());
      setErro("");
      setLogado(true);
    } catch {
      setErro("Servidor fora do ar");
    }
  }

  async function atualizar(id: number, tipo: "liberar" | "comprado") {
    const res = await fetch(`${API_URL}/admin/itens/${id}/${tipo}`, {
      method: "POST",
      headers: { "x-chave": chave },
    });
    if (!res.ok) {
      alert("Não foi possível atualizar");
      return;
    }
    carregar();
  }

  if (!logado) {
    return (
      <div style={{ maxWidth: 360, margin: "80px auto", padding: 16 }}>
        <h2>Painel dos noivos</h2>
        <input
          type="password"
          placeholder="Chave de acesso"
          value={chave}
          onChange={(e) => setChave(e.target.value)}
          style={{ width: "100%", padding: 8, marginTop: 12 }}
        />
        <button onClick={carregar} style={{ marginTop: 12, padding: 8 }}>
          Entrar
        </button>
        {erro && <p style={{ color: "crimson" }}>{erro}</p>}
      </div>
    );
  }

  const visiveis = itens.filter(
    (i) => filtro === "todos" || i.status === filtro,
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h2>Painel dos noivos</h2>
      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        {["todos", "reservado", "comprado", "disponivel"].map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            style={{ fontWeight: filtro === f ? "bold" : "normal" }}
          >
            {f}
          </button>
        ))}
      </div>

      {visiveis.map((i) => (
        <div
          key={i.id}
          style={{ borderBottom: "1px solid #ccc", padding: "10px 0" }}
        >
          <b>{i.nome}</b> ({i.comodo}) · {i.status}
          {i.reservado_por && (
            <div style={{ fontSize: 14 }}>
              {i.reservado_por} ({i.parentesco}) · {i.contato_email}
              {i.data_reserva &&
                ` · reservou em ${new Date(i.data_reserva).toLocaleDateString("pt-BR")}`}
            </div>
          )}
          <div style={{ marginTop: 6, display: "flex", gap: 8 }}>
            {i.status !== "comprado" && (
              <button onClick={() => atualizar(i.id, "comprado")}>
                Marcar comprado
              </button>
            )}
            {i.status !== "disponivel" && (
              <button
                onClick={() => {
                  if (confirm(`Liberar "${i.nome}"?`))
                    atualizar(i.id, "liberar");
                }}
              >
                Liberar
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}