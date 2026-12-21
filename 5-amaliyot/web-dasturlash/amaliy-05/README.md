# Shaxsiy blog (5-amaliy ish)

## Ishga tushirish
```
cd backend
npm install
node server.js
```
Keyin frontend/index.html faylini brauzerda oching.

## Endpointlar
| Metod | URL | Tavsif | Javob kodi |
|---|---|---|---|
| GET | /api/maqolalar?q=matn | ro‘yxat va qidiruv | 200 |
| GET | /api/maqolalar/:id | bitta maqola | 200, 404 |
| POST | /api/maqolalar | qo‘shish | 201, 400 |
| PUT | /api/maqolalar/:id | o‘zgartirish | 200, 400, 404 |
| DELETE | /api/maqolalar/:id | o‘chirish | 200, 404 |

## Tashqi API
Open-Meteo (kalit talab qilmaydi).
