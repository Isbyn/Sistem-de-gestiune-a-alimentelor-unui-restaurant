import { useState } from "react";
import styles from "./FormularAliment.module.css";

const DEPOZITARE = [
  { value: "Frigider", label: "Frigider" },
  { value: "congelator", label: "Congelator" },
  { value: "camara", label: "Cămară" }
];
const TITLU_MAX = 100;
const GOL = {
  titlu: "",
  depozitare: "Frigider",
  categorie_id: null,
  necesitaAprovizionare: false,
  imagine: ""
};

export default function FormularAliment({
  categorii = [],
  initial = GOL,
  onSubmit,
  onCancel,
  submitLabel = "Salvează",
  resetDupaSalvare = true,
  arataStatus = false
}) {
  const [titlu, setTitlu] = useState(initial.titlu ?? "");
  const [depozitare, setDepozitare] = useState(initial.depozitare ?? "Frigider");
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [disponibil, setDisponibil] = useState(!(initial.necesitaAprovizionare ?? false));
  const [imagine, setImagine] = useState(initial.imagine ?? "");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Numele alimentului este obligatoriu.";
    if (t.length > TITLU_MAX) return `Numele are maximum ${TITLU_MAX} de caractere.`;
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        titlu: titlu.trim(),
        depozitare,
        categorie_id: categorieId,
        necesitaAprovizionare: !disponibil,
        imagine: imagine.trim()
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setDepozitare(GOL.depozitare);
        setCategorieId(GOL.categorie_id);
        setDisponibil(true);
        setImagine(GOL.imagine);
      }
      if (onCancel) onCancel();
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  const inputStyle = {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #c3c7cf",
    outline: "none",
    fontFamily: "inherit",
    fontSize: "0.95rem",
    flex: 1,
    boxSizing: "border-box"
  };

  return (
    <form
      className="formular"
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
      style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "450px", margin: "0 0 2rem 0" }}
    >
      <div style={{ display: "flex", gap: "0.5rem", width: "100%" }}>
        <input
          type="text"
          placeholder="Nume aliment (ex: Lapte)"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
          style={{ ...inputStyle, borderColor: eroare ? "#991b1b" : "#c3c7cf" }}
        />

        <select
          value={depozitare}
          onChange={(e) => setDepozitare(e.target.value)}
          data-testid="form-depozitare"
          style={inputStyle}
        >
          {DEPOZITARE.map((d) => (
            <option key={d.value} value={d.value}>{d.label}</option>
          ))}
        </select>
      </div>

      <select
        value={categorieId ?? ""}
        onChange={(e) => setCategorieId(e.target.value === "" ? null : Number(e.target.value))}
        data-testid="form-categorie_id"
        style={inputStyle}
      >
        <option value="">Fără categorie</option>
        {categorii.map((c) => (
          <option key={c.id} value={c.id}>{c.nume}</option>
        ))}
      </select>

      <input
        type="url"
        placeholder="URL imagine (opțional)"
        value={imagine}
        onChange={(e) => setImagine(e.target.value)}
        data-testid="form-imagine"
        style={inputStyle}
      />

      {(arataStatus || !initial.id) && (
        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", alignSelf: "flex-start" }}>
          <input
            type="checkbox"
            checked={disponibil}
            onChange={(e) => setDisponibil(e.target.checked)}
            data-testid="form-necesitaAprovizionare"
            style={{ width: "16px", height: "16px", cursor: "pointer" }}
          />
          Este disponibil acum?
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error" style={{ color: "#991b1b", margin: 0 }}>
          {eroare}
        </p>
      )}

      <div className={styles.actions}>
        <button type="submit" className={`${styles.btn} ${styles.btnSave}`} disabled={trimite} data-testid="form-submit">
          {trimite ? "Se salvează..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className={`${styles.btn} ${styles.btnCancel}`} onClick={onCancel}>
            Anulează
          </button>
        )}
      </div>
    </form>
  );
}