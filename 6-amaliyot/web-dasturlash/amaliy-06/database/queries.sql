USE blog;

-- 1. 200 dan ko'p ko'rilgan 5 ta maqola
SELECT nomi, korishlar FROM maqolalar WHERE korishlar > 200 ORDER BY korishlar DESC LIMIT 5;
-- 2. Sarlavhasida "kun" so'zi bor maqolalar
SELECT nomi FROM maqolalar WHERE nomi LIKE '%kun%';
-- 3. Jami maqola va o'rtacha ko'rishlar
SELECT COUNT(*) AS jami, AVG(korishlar) AS ortacha FROM maqolalar;
-- 4. Eng ko'p va eng kam ko'rishlar
SELECT MAX(korishlar) AS eng_kop, MIN(korishlar) AS eng_kam FROM maqolalar;
-- 5. Har kategoriyadagi maqolalar soni va ko'rishlar yig'indisi
SELECT kategoriya_id, COUNT(*) AS soni, SUM(korishlar) AS jami FROM maqolalar GROUP BY kategoriya_id;
-- 6. Maqola va uning kategoriya nomi (INNER JOIN)
SELECT m.nomi, k.nomi AS kategoriya FROM maqolalar m INNER JOIN kategoriyalar k ON m.kategoriya_id = k.id;
-- 7. Barcha kategoriyalar, maqolasi yo'qlari ham (LEFT JOIN)
SELECT k.nomi, COUNT(m.id) AS soni FROM kategoriyalar k LEFT JOIN maqolalar m ON m.kategoriya_id = k.id GROUP BY k.id, k.nomi;
-- 8. Tanlangan maqolalar, yangilari birinchi
SELECT nomi, yaratilgan FROM maqolalar WHERE tanlangan = TRUE ORDER BY yaratilgan DESC;
-- 9. 1-maqolaning ko'rishlarini bittaga oshirish
UPDATE maqolalar SET korishlar = korishlar + 1 WHERE id = 1;
-- 10. 15-maqolani o'chirish
DELETE FROM maqolalar WHERE id = 15;
