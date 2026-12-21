// 1. Tungi rejim (hamma sahifada)
const rejim = document.querySelector("#rejim");
if (localStorage.getItem("rejim") === "tun") {
  document.body.classList.add("tun");
}
rejim.addEventListener("click", function () {
  const tunmi = document.body.classList.toggle("tun");
  localStorage.setItem("rejim", tunmi ? "tun" : "kun");
});

// 2. Statistika (faqat bosh sahifada)
if (document.querySelector("#jami")) {
  fetch(location.hostname.endsWith("github.io") ? "maqolalar.json" : "http://localhost:3000/api/maqolalar")
    .then(function (res) {
      if (!res.ok) throw new Error("Xato");
      return res.json();
    })
    .then(function (royxat) {
      const summa = royxat.reduce((s, m) => s + m.korishlar, 0);
      const engKatta = royxat.reduce((max, m) => Math.max(max, m.korishlar), 0);
      const mashhur = royxat.find(m => m.korishlar === engKatta);

      document.querySelector("#jami").textContent = royxat.length;
      document.querySelector("#ortacha").textContent = royxat.length ? Math.round(summa / royxat.length) : 0;
      document.querySelector("#mashhur").textContent = mashhur ? mashhur.nomi : "yo‘q";
    })
    .catch(function () {
      document.querySelector("#mashhur").textContent = "server ishlamayapti";
    });
}

// 3. Modal oyna (faqat maqolalar sahifasida)
const modal = document.querySelector("#modal");
if (modal) {
  // Event delegation: bitta tinglovchi ota konteynerda
  document.querySelector("#konteyner").addEventListener("click", function (e) {
    const tugma = e.target.closest(".batafsil");
    if (!tugma) return;

    const id = Number(tugma.closest(".karta").dataset.id);
    const m = maqolalar.find(x => x.id === id);

    document.querySelector("#modal-rasm").src = m.rasm;
    document.querySelector("#modal-rasm").alt = m.nomi;
    document.querySelector("#modal-nom").textContent = m.nomi;
    document.querySelector("#modal-info").textContent = "Teglar: " + m.teglar.join(", ");
    document.querySelector("#modal-matn").textContent = m.matn;
    modal.hidden = false;
  });

  function yop() {
    modal.hidden = true;
  }
  document.querySelector("#yopish").addEventListener("click", yop);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) yop(); // faqat fon bosilsa
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") yop();
  });
}

// 4. Forma tekshiruvi (faqat aloqa sahifasida)
const forma = document.querySelector("#forma");
if (forma) {
  // Xato matnini yozadi, maydon to‘g‘ri bo‘lsa true qaytaradi
  function tekshir(id, togri, xabar) {
    document.querySelector("#" + id + "-xato").textContent = togri ? "" : xabar;
    return togri;
  }

  forma.addEventListener("submit", function (e) {
    e.preventDefault();
    const ism = document.querySelector("#ism").value.trim();
    const email = document.querySelector("#email").value.trim();
    const telefon = document.querySelector("#telefon").value.trim();
    const xabar = document.querySelector("#xabar").value.trim();

    const natijalar = [
      tekshir("ism", ism.length >= 2, "Ismingizni yozing (kamida 2 ta harf)"),
      tekshir("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Email noto‘g‘ri"),
      tekshir("telefon", /^\+998\d{9}$/.test(telefon), "Format: +998XXXXXXXXX"),
      tekshir("xabar", xabar.length >= 10, "Xabar kamida 10 ta belgidan iborat bo‘lsin")
    ];
    const hammasi = natijalar.every(n => n);

    document.querySelector("#muvaffaqiyat").hidden = !hammasi;
    if (hammasi) forma.reset();
  });
}
