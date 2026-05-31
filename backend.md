BACKEND UKL

ket: token admin ditaruh di Authorization Bearer Token


Base URL
https://uklbewisata-production.up.railway.app 

register (post)
https://uklbewisata-production.up.railway.app/users 
body raw json
{
  "name": "admin",
  "email": "admin@gmail.com",
  "password": "123456",
  "role": "ADMIN"
}


login (post)
https://uklbewisata-production.up.railway.app/auth/login 
body raw json
{
  "email": "admin@gmail.com",
  "password": "123456"
}





















WISATA 

ADD wisata (post)
https://uklbewisata-production.up.railway.app/wisata 
body form-data

Ket: pake token admin dari output login

GET wisata (get)
https://uklbewisata-production.up.railway.app/wisata 
Ket: semua bisa akses

GET wisata by id (get)
https://uklbewisata-production.up.railway.app/wisata/:id
Ket: semua bisa akses

EDIT wisata (put)
https://uklbewisata-production.up.railway.app/wisata/:id
Ket: pakai token admin

DELETE wisata (delete)
https://uklbewisata-production.up.railway.app/wisata/:id
Ket: pake token admin & Tidak bisa dihapus kalau lagi di gunakan di tabel lain













BOOKING

ADD booking (post)
https://uklbewisata-production.up.railway.app/booking 
body raw json
{
  "customerName": "admin",
  "customerEmail": "admin@gmail.com",
  "customerPhone": "08123456789",
  "wisataId": 1,
  "totalTicket": 2,
  "visitDate": "2026-05-30"
}
Ket: semua bisa akses

GET booking (get)
https://uklbewisata-production.up.railway.app/booking
Ket: pake token admin

GET booking by id (get)
https://uklbewisata-production.up.railway.app/booking/:id
Ket: pake token admin

Booking payment (put)
https://uklbewisata-production.up.railway.app/booking/1/payment 
body form-data

Ket: semua bisa akses



