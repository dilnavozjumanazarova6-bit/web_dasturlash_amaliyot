const konteyner = document.querySelector("#konteyner");
const qidiruv = document.querySelector("#qidiruv");
const kategoriya = document.querySelector("#kategoriya");
const saralash = document.querySelector("#saralash");

// Element yaratib, ichiga matn yozadigan yordamchi funksiya
function yarat(teg, matn) {
  const element = document.createElement(teg);
  element.textContent = matn;
  return element;
}

// Kartalarni sahifaga chiqarish
function chiqar(royxat) {
  konteyner.innerHTML = "";
  royxat.forEach(function (m) {
    const karta = yarat("article", "");
    karta.className = "post karta";
    karta.dataset.id = m.id;

    const rasm = document.createElement("img");
    rasm.src = m.rasm;
    rasm.alt = m.nomi;

    const tugma = yarat("button", "Batafsil");
    tugma.className = "batafsil";

    const belgi = m.tanlangan ? "★ " : "";
    karta.append(rasm, yarat("h3", belgi + m.nomi), yarat("p", m.sana), yarat("p", m.kategoriya + ", " + m.korishlar + " marta ko‘rilgan"), tugma);
    konteyner.append(karta);
  });
  document.querySelector("#soni").textContent = royxat.length;
  document.querySelector("#topilmadi").hidden = royxat.length > 0;
}

// Qidiruv, filtr va saralash birga ishlaydi
function yangila() {
  const soz = qidiruv.value.trim().toLowerCase();

  const natija = maqolalar.filter(function (m) {
    const nomMos = m.nomi.toLowerCase().includes(soz);
    const turMos = kategoriya.value === "hammasi" || m.kategoriya === kategoriya.value;
    return nomMos && turMos;
  });

  if (saralash.value === "osish") natija.sort((a, b) => a.korishlar - b.korishlar);
  if (saralash.value === "kamayish") natija.sort((a, b) => b.korishlar - a.korishlar);
  if (saralash.value === "alifbo") natija.sort((a, b) => a.nomi.localeCompare(b.nomi));

  chiqar(natija);
}

// Kategoriyalarni massivdan olish (Set takrorlarni olib tashlaydi)
const turlar = new Set(maqolalar.map(m => m.kategoriya));
turlar.forEach(function (tur) {
  const variant = yarat("option", tur);
  variant.value = tur;
  kategoriya.append(variant);
});

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);
yangila();
