// Jonli saytda server yo'q, shuning uchun ma'lumot fayldan o'qiladi
const JONLI = location.hostname.endsWith("github.io");
const API = JONLI ? "maqolalar.json" : "http://localhost:3000/api/maqolalar";
const konteyner = document.querySelector("#konteyner");
const qidiruv = document.querySelector("#qidiruv");
const kategoriya = document.querySelector("#kategoriya");
const saralash = document.querySelector("#saralash");
const holat = document.querySelector("#holat");
let maqolalar = []; // serverdan keladi

function yarat(teg, matn) {
  const element = document.createElement(teg);
  element.textContent = matn;
  return element;
}

function chiqar(royxat) {
  konteyner.innerHTML = "";
  royxat.forEach(function (m) {
    const karta = yarat("article", "");
    karta.className = "post karta";
    karta.dataset.id = m.id;

    const rasm = document.createElement("img");
    rasm.src = m.rasm;
    rasm.alt = m.nomi;

    const batafsil = yarat("button", "Batafsil");
    batafsil.className = "batafsil";
    const ochirish = yarat("button", "O‘chirish");
    ochirish.className = "ochirish";

    karta.append(rasm, yarat("h3", m.nomi), yarat("p", m.sana),
      yarat("p", m.kategoriya + ", " + m.korishlar + " marta ko‘rilgan"), batafsil);
    if (!JONLI) karta.append(" ", ochirish);
    konteyner.append(karta);
  });
  document.querySelector("#soni").textContent = royxat.length;
  document.querySelector("#topilmadi").hidden = royxat.length > 0;
}

function yangila() {
  const soz = qidiruv.value.trim().toLowerCase();
  const natija = maqolalar.filter(function (m) {
    const turMos = kategoriya.value === "hammasi" || m.kategoriya === kategoriya.value;
    return m.nomi.toLowerCase().includes(soz) && turMos;
  });
  if (saralash.value === "osish") natija.sort((a, b) => a.korishlar - b.korishlar);
  if (saralash.value === "kamayish") natija.sort((a, b) => b.korishlar - a.korishlar);
  if (saralash.value === "alifbo") natija.sort((a, b) => a.nomi.localeCompare(b.nomi));
  chiqar(natija);
}

function turlarniChiqar() {
  const tanlov = kategoriya.value;
  kategoriya.length = 1; // faqat "Barcha kategoriyalar" qoladi
  new Set(maqolalar.map(m => m.kategoriya)).forEach(function (tur) {
    kategoriya.add(new Option(tur, tur));
  });
  kategoriya.value = tanlov;
  if (kategoriya.selectedIndex < 0) kategoriya.value = "hammasi";
}

// Serverga so'rov: xato bo'lsa server xabarini qaytaradi
async function sorov(url, sozlama) {
  const res = await fetch(url, sozlama);
  const data = await res.json();
  if (!res.ok) throw new Error(data.xato);
  return data;
}

function xatoKorsat(xato) {
  // TypeError: serverga ulanib bo'lmadi
  holat.textContent = xato instanceof TypeError
    ? "Server ishlamayapti. backend papkasida node server.js ni ishga tushiring."
    : "Xatolik: " + xato.message;
}

async function yuklash() {
  holat.textContent = "Yuklanmoqda...";
  try {
    maqolalar = await sorov(API);
    holat.textContent = "";
    turlarniChiqar();
    yangila();
  } catch (xato) {
    xatoKorsat(xato);
  }
}

// Yangi maqola qo'shish (POST)
const qoshish = document.querySelector("#qoshish");
qoshish.addEventListener("submit", async function (e) {
  e.preventDefault();
  try {
    await sorov(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(qoshish)))
    });
    qoshish.reset();
    await yuklash();
  } catch (xato) {
    xatoKorsat(xato);
  }
});

// O'chirish (DELETE), event delegation
konteyner.addEventListener("click", async function (e) {
  const tugma = e.target.closest(".ochirish");
  if (!tugma || !confirm("Rostdan o‘chirilsinmi?")) return;
  try {
    await sorov(API + "/" + tugma.closest(".karta").dataset.id, { method: "DELETE" });
    await yuklash();
  } catch (xato) {
    xatoKorsat(xato);
  }
});

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);
yuklash();
if (JONLI) qoshish.hidden = true;
