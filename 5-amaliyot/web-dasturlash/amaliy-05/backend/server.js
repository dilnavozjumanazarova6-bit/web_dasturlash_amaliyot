const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Ma'lumotlar fayli bilan ishlash
const fayl = path.join(__dirname, "data.json");
const oqi = () => JSON.parse(fs.readFileSync(fayl, "utf8"));
const yoz = d => fs.writeFileSync(fayl, JSON.stringify(d, null, 2));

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

// 1. Ro'yxat (?q=matn bo'yicha qidiruv)
app.get("/api/maqolalar", (req, res) => {
  const q = String(req.query.q || "").toLowerCase();
  res.json(oqi().filter(m => m.nomi.toLowerCase().includes(q)));
});

// 2. Bitta maqola
app.get("/api/maqolalar/:id", (req, res) => {
  const m = oqi().find(x => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ xato: "Topilmadi" });
  res.json(m);
});

// 3. Qo'shish
app.post("/api/maqolalar", (req, res) => {
  const b = req.body || {};
  const xato = tekshir(b);
  if (xato) return res.status(400).json({ xato });

  const d = oqi();
  const yangi = {
    id: Date.now(),
    ...maydonlar(b),
    sana: new Date().toLocaleDateString("ru-RU"),
    tanlangan: false,
    rasm: "rasmlar/1.svg",
    teglar: ["yangi"]
  };
  d.push(yangi);
  yoz(d);
  res.status(201).json(yangi);
});

// 4. O'zgartirish
app.put("/api/maqolalar/:id", (req, res) => {
  const d = oqi();
  const m = d.find(x => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ xato: "Topilmadi" });

  const b = req.body || {};
  const xato = tekshir(b);
  if (xato) return res.status(400).json({ xato });

  Object.assign(m, maydonlar(b));
  yoz(d);
  res.json(m);
});

// 5. O'chirish
app.delete("/api/maqolalar/:id", (req, res) => {
  const d = oqi();
  const qolgan = d.filter(x => x.id !== Number(req.params.id));
  if (qolgan.length === d.length) return res.status(404).json({ xato: "Topilmadi" });
  yoz(qolgan);
  res.json({ xabar: "O'chirildi" });
});

app.listen(3000, () => console.log("http://localhost:3000"));
