# Restaurant Explorer (React)

Restaurant Explorer adalah aplikasi frontend berbasis **React.js** yang menampilkan daftar restoran menggunakan **Dicoding Restaurant API**.  
Aplikasi ini memungkinkan pengguna melihat daftar restoran, detail restoran, serta ulasan cutomer dengan tampilan modern dan responsif.

Project ini dibuat sebagai bagian dari **Frontend Developer Test **.

---

## Features
- Menampilkan daftar restoran dari API
- Halaman detail restoran
- Rating restoran
- Daftar menu makanan & minuman
- Customer reviews
- SPA Routing menggunakan React Router
- Responsive UI
- Deployed ke Netlify

## Tech Stack

- **React.js** (Frontend Library)
- **React Router DOM** (Routing SPA)
- **Vite** (Build Tool)
- **JavaScript (ES6+)**
- **CSS**
- **Netlify** (Deployment)


## API yang Digunakan

Project ini menggunakan **API terbuka** dari Dicoding:
Base URL:  https://restaurant-api.dicoding.dev 

**GET /list** -> Digunakan untuk menampilkan daftar restoran
**GET /detail/:id**
Digunakan untuk menampilkan detail restoran, termasuk:
- Deskripsi
- Alamat
- Menu makanan & minuman
- Customer reviews

## Struktur Folder
```bash
frontend-test/
│
├── public/
│
├── src/
│   ├── components/ 
│   │   ├── Filterbar.jsx
│   │   ├── RestaurantCard.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Detail.jsx
│   │
│   ├── services/
│   │   └── api.js                  #logic komunikasi dengan API eksternal.
│   │
│   ├── App.jsx
│   └── main.jsx 
│   ├── index.css
│   └── main.jsx
|
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── netlify.toml                    #konfigurasi deployment aplikasi React (SPA) di Netlify.
```
## Versi yang Digunakan

- **Node.js**: v24.0.2
- **React**: ^18.3.1
- **React Router DOM**: ^6.30.3
- **Vite**: ^7.2.4

## Development Process
1. Inisialisasi Project
   Menggunakan React + Vite
2. Menjalankan Projek Lokal
3. Integrasi REST API
4. Pembuatan Halaman 
   Home Page
   - Menampilkan list restoran
   - Menggunakan component RestaurantCard
   - Data diambil dari API /list
   
   Detail Page
   - Menampilkan detail restoran
   - Data diambil dari API /detail/:id
   - Menampilkan menu & customer reviews
5. Build untuk Production
6. Push Github
7. Deployment ke netlify.app

👨‍💻 Author
Dwi Cahya
Frontend Developer (React)

Github : https://github.com/dwicahyamaulani/FrontendDevReactjs-dwicahyamaulani.git

Netlify : https://restaurants-frontendtest.netlify.app/ 
