import { useEffect, useState } from "react";

type PixModalProps = {
  aberto: boolean;
  onFechar: () => void;
};

const CHAVE = "Matheusverdan07@gmail.com";

 export function PixModal({ aberto, onFechar }: PixModalProps) {
  const [copiado, setCopiado] = useState(false);

  async function copiarChave() {
    try {
      await navigator.clipboard.writeText(CHAVE);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      alert("Não foi possível copiar. Selecione a chave e copie manualmente.");
    }
  }

  useEffect(() => {
    if (!aberto) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onFechar();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [aberto, onFechar]);

  return (
    <div className={`pix-modal ${aberto ? "aberto" : ""}`} onClick={onFechar}>
      <div className="pix-modal__box" onClick={(e) => e.stopPropagation()}>
        <button className="pix-modal__fechar" onClick={onFechar}>
          &times;
        </button>
        <h3>Cartão Presente</h3>
        <img className="pix-modal__qr" src="/QRcodePIX.jpg" alt="QR Code Pix" />
        <p className="pix-modal__label">ou copie a chave:</p>
        <div className="pix-modal__chave">
          <span>{CHAVE}</span>
          <button className="copy" onClick={copiarChave}>
            Copiar
          </button>
        </div>
        <hr />
        <p>
          Nome: <b>MATHEUS VERDAN CAMPOS MACHADO</b>
        </p>
        <hr />
        <p>
          Banco: <b>Santander</b>
        </p>
        <span className={`pix-modal__feedback ${copiado ? "visivel" : ""}`}>
          Chave copiada!
        </span>
      </div>
    </div>
  );
}
