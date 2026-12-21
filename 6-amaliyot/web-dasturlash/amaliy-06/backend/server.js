const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Kiritilgan ma'lumotni tekshirish: xato bo'lsa matn, to'g'ri bo'lsa null
function tekshir(b) {
  const matnmi = x => typeof x === "string" && x.trim() !== "";
  if (!matnmi(b.nomi) || !matnmi(b.kategoriya) || !matnmi(b.matn)) {
    return "Sarlavha, kategoriya va matn majburiy";
  }
  if (!(Number(b.korishlar) > 0)) return "Ko'rishlar soni musbat son bo'lishi kerak";
  return null;
}

// Faqat kerakli maydonlarni olish
const maydonlar = b => ({
  nomi: b.nomi.trim(),
  kategoriya: b.kategoriya.trim().toLowerCase(),
  matn: b.matn.trim(),
  korishlar: Number(b.korishlar)
});

const SELECT = `SELECT m.id, m.nomi, m.matn, m.korishlar, m.tanlangan, m.rasm, m.teglar,
  DATE_FORMAT(m.yaratilgan, '%d.%m.%Y') AS sana, k.nomi AS kategoriya
  FROM maqolalar m LEFT JOIN kategoriyalar k ON m.kategoriya_id = k.id`;

const tayyorla = m => ({ ...m, tanlangan: Boolean(m.tanlangan), teglar: m.teglar.split(",") });

// try/catch ni bir joyda yozamiz
const xavfsiz = ish => async (req, res) => {
  try {
    await ish(req, res);
  } catch (e) {
    console.error(e);
    res.status(500).json({ xato: "Server xatosi" });
  }
};

// Kategoriya id sini topadi, bo'lmasa qo'shadi
async function kategoriyaId(nomi) {
  const [r] = await db.query(
    "INSERT INTO kategoriyalar (nomi) VALUES (?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)", [nomi]);
  return r.insertId;
}

async function bitta(id) {
  const [rows] = await db.query(SELECT + " WHERE m.id = ?", [id]);
  return rows[0] && tayyorla(rows[0]);
}

app.get("/api/maqolalar", xavfsiz(async (req, res) => {
  const q = `%${req.query.q || ""}%`;
  const [rows] = await db.query(SELECT + " WHERE m.nomi LIKE ? ORDER BY m.id", [q]);
  res.json(rows.map(tayyorla));
}));

app.get("/api/maqolalar/:id", xavfsiz(async (req, res) => {
  const m = await bitta(req.params.id);
  if (!m) return res.status(404).json({ xato: "Topilmadi" });
  res.json(m);
}));

app.post("/api/maqolalar", xavfsiz(async (req, res) => {
  const b = req.body || {};
  const xato = tekshir(b);
  if (xato) return res.status(400).json({ xato });

  const m = maydonlar(b);
  const [r] = await db.query(
    "INSERT INTO maqolalar (nomi, matn, korishlar, teglar, kategoriya_id) VALUES (?, ?, ?, ?, ?)",
    [m.nomi, m.matn, m.korishlar, "yangi", await kategoriyaId(m.kategoriya)]);
  res.status(201).json(await bitta(r.insertId));
}));

app.put("/api/maqolalar/:id", xavfsiz(async (req, res) => {
  if (!(await bitta(req.params.id))) return res.status(404).json({ xato: "Topilmadi" });
  const b = req.body || {};
  const xato = tekshir(b);
  if (xato) return res.status(400).json({ xato });

  const m = maydonlar(b);
  await db.query(
    "UPDATE maqolalar SET nomi = ?, matn = ?, korishlar = ?, kategoriya_id = ? WHERE id = ?",
    [m.nomi, m.matn, m.korishlar, await kategoriyaId(m.kategoriya), req.params.id]);
  res.json(await bitta(req.params.id));
}));

app.delete("/api/maqolalar/:id", xavfsiz(async (req, res) => {
  const [r] = await db.query("DELETE FROM maqolalar WHERE id = ?", [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ xato: "Topilmadi" });
  res.json({ xabar: "O'chirildi" });
}));

app.listen(3000, () => console.log("http://localhost:3000"));
