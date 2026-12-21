# Shaxsiy blog (6-amaliy ish)

**Jonli sayt:** (havolani shu yerga yozing)

## Jadvallar (1:N)
- kategoriyalar (id PK, nomi)
- maqolalar (id PK, nomi, matn, korishlar, reyting, tanlangan, rasm, teglar, kategoriya_id FK, yaratilgan)

`kategoriyalar.id` 1 ── N `maqolalar.kategoriya_id`

## Ishga tushirish
1. XAMPP da MySQL ni yoqing.
2. phpMyAdmin da avval `database/schema.sql`, keyin `database/seed.sql` ni import qiling.
3. `backend` ichida `.env.example` dan nusxa olib, nomini `.env` qiling.
4. `npm install`, keyin `node server.js`.

## Endpointlar
| Metod | URL | Tavsif | Kodlar |
|---|---|---|---|
| GET | /api/maqolalar?q= | ro‘yxat, qidiruv | 200, 500 |
| GET | /api/maqolalar/:id | bitta maqola | 200, 404, 500 |
| POST | /api/maqolalar | qo‘shish | 201, 400, 500 |
| PUT | /api/maqolalar/:id | o‘zgartirish | 200, 400, 404, 500 |
| DELETE | /api/maqolalar/:id | o‘chirish | 200, 404, 500 |
