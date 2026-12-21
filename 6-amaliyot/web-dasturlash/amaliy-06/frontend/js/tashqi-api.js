const forma = document.querySelector("#obhavo");
const holat = document.querySelector("#holat");
const natija = document.querySelector("#natija");

async function olish(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Serverdan javob kelmadi");
  return res.json();
}

forma.addEventListener("submit", async function (e) {
  e.preventDefault();
  const shahar = document.querySelector("#shahar").value.trim();
  if (!shahar) {
    holat.textContent = "Shahar nomini yozing";
    return;
  }
  const tugma = forma.querySelector("button");
  tugma.disabled = true;
  natija.innerHTML = "";
  holat.textContent = "Yuklanmoqda...";

  try {
    // 1-so'rov: shahar koordinatasini topish
    const joy = await olish("https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(shahar));
    if (!joy.results) throw new Error("Bunday shahar topilmadi");
    const s = joy.results[0];

    // 2-so'rov: shu joyning ob-havosi
    const data = await olish("https://api.open-meteo.com/v1/forecast?latitude=" + s.latitude +
      "&longitude=" + s.longitude + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m");

    const qatorlar = [
      ["Shahar", s.name],
      ["Davlat", s.country],
      ["Harorat", data.current.temperature_2m + " °C"],
      ["Namlik", data.current.relative_humidity_2m + " %"],
      ["Shamol", data.current.wind_speed_10m + " km/soat"]
    ];
    const karta = document.createElement("div");
    karta.className = "post";
    qatorlar.forEach(function ([nom, qiymat]) {
      const p = document.createElement("p");
      p.textContent = nom + ": " + qiymat;
      karta.append(p);
    });
    natija.append(karta);
    holat.textContent = "";
  } catch (xato) {
    holat.textContent = xato instanceof TypeError
      ? "Internet aloqasini tekshiring"
      : "Xatolik: " + xato.message;
  } finally {
    tugma.disabled = false;
  }
});
