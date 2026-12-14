import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaAliment } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id (din token)

const SELECT_ALIMENT = `
  SELECT a.id, a.titlu, a.depozitare, a.necesitaAprovizionare, a.imagine,
         a.categorie_id, c.nume AS categorie_nume, a.created_at
  FROM alimente a
  LEFT JOIN categorii c ON c.id = a.categorie_id
`;

function mapAliment(row) {
  return { ...row, necesitaAprovizionare: Boolean(row.necesitaAprovizionare) };
}

async function getAliment(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_ALIMENT} WHERE a.id = ? AND a.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapAliment(rows[0]) : null;
}

async function loadAliment(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const aliment = await getAliment(id, req.user.id);
  if (!aliment) {
    res.status(404).json({ error: "Alimentul nu există" });
    return null;
  }
  return aliment;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_ALIMENT} WHERE a.user_id = ? ORDER BY a.necesitaAprovizionare DESC, a.created_at DESC, a.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapAliment));
});

router.get("/:id", async (req, res) => {
  const aliment = await loadAliment(req, res);
  if (aliment) res.json(aliment);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaAliment(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const [result] = await pool.query(
    `INSERT INTO alimente (user_id, categorie_id, titlu, depozitare, necesitaAprovizionare, imagine)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      req.user.id,
      date.categorie_id,
      date.titlu,
      date.depozitare,
      date.necesitaAprovizionare,
      date.imagine,
    ]
  );
  res.status(201).json(await getAliment(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
  const aliment = await loadAliment(req, res);
  if (!aliment) return;

  const { erori, date } = valideazaAliment(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE alimente SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), aliment.id, req.user.id]
  );
  res.json(await getAliment(aliment.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
  const aliment = await loadAliment(req, res);
  if (!aliment) return;

  await pool.query("DELETE FROM alimente WHERE id = ? AND user_id = ?", [
    aliment.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;