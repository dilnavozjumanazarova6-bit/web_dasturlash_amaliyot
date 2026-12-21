SET NAMES utf8mb4;
USE blog;

INSERT INTO kategoriyalar (id, nomi) VALUES
(1, 'dasturlash'),
(2, 'hayot'),
(3, 'sayohat'),
(4, 'kitob');

INSERT INTO maqolalar (nomi, matn, korishlar, tanlangan, rasm, teglar, kategoriya_id) VALUES
('Birinchi yozuv', 'Bugun o''zimning birinchi saytimni yaratdim. Hali ko''p narsani bilmayman, lekin o''rganyapman.', 320, 1, 'rasmlar/1.svg', 'kod,tajriba', 1),
('Nimalarni yozaman?', 'Kundalik hayotim, o''qigan kitoblarim va o''rganayotgan narsalarim haqida yozmoqchiman.', 210, 0, 'rasmlar/2.svg', 'reja', 2),
('Talabalik hayotim', 'Darslar, do‘stlar va imtihonlar: talabalik esda qoladigan davr.', 450, 1, 'rasmlar/3.svg', 'universitet', 2),
('Vaqtni to‘g‘ri taqsimlash', 'Har kuni kichik reja tuzsam, ishlarim osonlashadi.', 180, 0, 'rasmlar/4.svg', 'reja', 2),
('Xivaga sayohat', 'Ichan qal’a ko‘chalarida yurish alohida taassurot qoldiradi.', 530, 1, 'rasmlar/5.svg', 'Xorazm,tarix', 3),
('Buxoroda bir kun', 'Qadimiy minoralar va sokin hovuz bo‘yida o‘tgan kun.', 270, 0, 'rasmlar/6.svg', 'tarix', 3),
('Sevimli kitoblarim', 'O‘tkan kunlar va boshqa sevimli asarlarim haqida fikrlarim.', 240, 1, 'rasmlar/7.svg', 'mutolaa', 4),
('Har kuni o‘qish odati', 'Kuniga o‘n bet o‘qish ham katta natija beradi.', 160, 0, 'rasmlar/8.svg', 'odat,mutolaa', 4),
('Git va GitHub darsi', 'Commit qilishni o‘rganib, loyiha tarixini saqlay boshladim.', 390, 0, 'rasmlar/9.svg', 'git', 1),
('Dam olish kunim', 'Oila bilan suhbat va sayr eng yaxshi dam olish.', 130, 0, 'rasmlar/10.svg', 'dam', 2),
('CSS bilan ishlash', 'Ranglar va joylashuvni CSS orqali o''rganyapman.', 140, 0, 'rasmlar/1.svg', 'blog', 1),
('Samarqand taassurotlari', 'Registon maydoni juda chiroyli.', 310, 0, 'rasmlar/5.svg', 'blog', 3),
('Ertalabki odatlar', 'Kunni erta boshlash menga yoqadi.', 95, 0, 'rasmlar/4.svg', 'blog', 2),
('Kutubxonada bir kun', 'Sokin joyda o''qish osonroq.', 120, 0, 'rasmlar/8.svg', 'blog', 4),
('Birinchi API', 'Saytim serverdan ma''lumot oladigan bo''ldi.', 205, 0, 'rasmlar/9.svg', 'blog', 1);
