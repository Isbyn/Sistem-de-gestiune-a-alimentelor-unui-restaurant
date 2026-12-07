import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import FormularAliment from "../components/FormularAliment.jsx";
import {
  deleteAliment,
  fetchAliment,
  fetchCategorii,
  updateAliment,
} from "../api.js";
import styles from "./AlimentDetaliuPage.module.css";

const ETICHETE_DEPOZITARE = {
  Frigider: "Frigider",
  congelator: "Congelator",
  camara: "Cămară",
};

export default function AlimentDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [aliment, setAliment] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchAliment(id), fetchCategorii()])
      .then(([dateAliment, dateCategorii]) => {
        if (!ignore) {
          setAliment(dateAliment);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateAliment(aliment.id, modificari);
    setAliment(actualizat);
    setEditare(false);
  }

  // „Șterge” din CRUD
  async function handleDelete() {
    if (!window.confirm(`Ștergi „${aliment.titlu}”?`)) return;
    try {
      await deleteAliment(aliment.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă detaliile...
      </p>
    );
  }

  if (error && !aliment) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Alimentul nu a putut fi încărcat: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Înapoi la listă
      </Link>

      {editare ? (
        <>
          <h2>Editează aliment</h2>
          <FormularAliment
            categorii={categorii}
            initial={aliment}
            onSubmit={handleSave}
            onCancel={() => setEditare(false)}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
        </>
      ) : (
        <>
          <h2
            className={aliment.necesitaAprovizionare ? styles.done : undefined}
            data-testid="detail-title"
          >
            {aliment.titlu}
          </h2>

          {aliment.imagine && (
            <img
              src={aliment.imagine}
              alt={aliment.titlu}
              style={{
                maxWidth: "100%",
                maxHeight: "220px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            />
          )}

          <dl className={styles.fields}>
            <dt>Zonă de depozitare</dt>
            <dd>
              <span className={`badge badge-${aliment.depozitare}`}>
                {ETICHETE_DEPOZITARE[aliment.depozitare]}
              </span>
            </dd>

            <dt>Categorie</dt>
            <dd>{aliment.categorie_nume ?? "Fără categorie"}</dd>

            <dt>Disponibilitate stoc</dt>
            <dd>
              {aliment.necesitaAprovizionare
                ? "Lipsă stoc (necesită aprovizionare)"
                : "În stoc (Disponibil)"}
            </dd>

            <dt>Adăugat la</dt>
            <dd>{new Date(aliment.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}