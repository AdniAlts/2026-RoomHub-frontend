# RoomHub Frontend

> Sistem Manajemen Peminjaman Ruangan - Frontend Application

## 📋 Deskripsi

RoomHub Frontend adalah aplikasi web untuk mengelola peminjaman ruangan dengan fitur CRUD lengkap, pencarian, dan filter. Dibangun menggunakan React 19, TypeScript, dan Vite untuk performa optimal.

## ✨ Fitur

### v1.0.0 (Current)
- ✅ **Daftar Peminjaman** - Menampilkan semua data peminjaman dalam bentuk tabel
- 🔍 **Pencarian** - Cari berdasarkan ID booking atau nama peminjam
- 🔽 **Filter Status** - Filter peminjaman berdasarkan status (Pending/Approved/Rejected)
- ➕ **Form Peminjaman** - Buat peminjaman baru dengan validasi lengkap
- 📄 **Detail Peminjaman** - Lihat detail dan kelola status peminjaman
- ✅ **Approve/Reject** - Ubah status peminjaman (Approve/Reject)
- 🗑️ **Hapus Peminjaman** - Hapus data peminjaman dengan konfirmasi
- 🧭 **Navigasi** - Routing lengkap dengan React Router
- 🎨 **UI Responsif** - Desain yang clean dan user-friendly

## 🛠️ Tech Stack

- **React** 19.2.0 - UI Library
- **TypeScript** 5.9.3 - Type Safety
- **Vite** 7.3.1 - Build Tool & Dev Server
- **React Router DOM** 7.13.0 - Client-side Routing
- **Axios** 1.13.5 - HTTP Client
- **CSS3** - Styling

- **CSS3** - Styling

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 atau lebih tinggi)
- npm atau yarn
- Backend API berjalan di `http://localhost:5195`

### Installation

```bash
# Clone repository
git clone <repository-url>
cd 2026-RoomHub-frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env dan sesuaikan VITE_API_URL jika diperlukan

# Run development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### Available Scripts
 
```bash
npm run dev      # Menjalankan development server
npm run build    # Build untuk production
npm run preview  # Preview production build
npm run lint     # Jalankan ESLint
```

## 📁 Struktur Proyek

```
src/
├── components/       # Reusable components
├── pages/           # Page components
│   ├── BookingList.tsx      # Halaman daftar peminjaman
│   ├── BookingForm.tsx      # Form peminjaman baru
│   └── BookingDetail.tsx    # Detail & status management
├── services/        # API services
│   ├── api.ts               # Axios configuration
│   └── bookingService.ts    # Booking API calls
├── styles/          # CSS stylesheets
│   ├── BookingList.css
│   ├── BookingForm.css
│   └── BookingDetail.css
├── types/           # TypeScript types
│   └── index.ts
├── App.tsx          # Main app with routing
└── main.tsx         # Entry point
```

## 🔌 API Integration

Backend API endpoint: `http://localhost:5195/api`

### Endpoints yang digunakan:

- `GET /api/Bookings` - Ambil semua peminjaman
- `GET /api/Bookings/{id}` - Ambil detail peminjaman
- `POST /api/Bookings` - Buat peminjaman baru
- `PUT /api/Bookings/{id}/status` - Update status peminjaman
- `DELETE /api/Bookings/{id}` - Hapus peminjaman
- `GET /api/Rooms` - Ambil daftar ruangan

## 🎯 Fitur Detail

### 1. Daftar Peminjaman
- Tabel dengan kolom: ID, Nama Peminjam, ID Peminjam, Ruangan, Kode Ruangan, Tujuan, Waktu, Status
- Search box untuk cari berdasarkan ID atau nama peminjam
- Dropdown filter untuk status (All/Pending/Approved/Rejected)
- Counter menampilkan "X dari Y peminjaman"
- Button refresh untuk reload data
- Button "Detail" untuk navigasi ke halaman detail

### 2. Form Peminjaman Baru
- Input: Nama Peminjam, ID Peminjam, Dropdown Ruangan, Tujuan, Waktu Mulai & Selesai
- Validasi:
  - Semua field wajib diisi
  - Waktu selesai harus lebih dari waktu mulai
  - Format datetime otomatis convert ke UTC
- Notifikasi sukses/error
- Redirect ke daftar setelah berhasil

### 3. Detail & Status Management
- Tampilkan semua informasi peminjaman lengkap
- Button "Approve" & "Reject" untuk ubah status
- Button "Hapus Peminjaman" dengan konfirmasi
- Badge status dengan warna berbeda (Pending/Approved/Rejected)
- Back navigation ke daftar

## 🎨 UI/UX Features

- **Responsive Design** - Tampilan optimal di desktop & mobile
- **Loading States** - Indikator loading saat fetch data
- **Error Handling** - Pesan error yang informatif dengan retry button
- **Empty States** - Pesan ketika tidak ada data
- **Confirmation Dialogs** - Konfirmasi sebelum aksi destructive
- **Status Badges** - Visual indicator untuk status dengan color coding
- **Clear Filters** - Tombol untuk reset semua filter
- **Toast Notifications** - Feedback untuk aksi user

## 🔧 Configuration

### Environment Variables

```env
VITE_API_URL=http://localhost:5195/api
```

### TypeScript Configuration

Project menggunakan strict mode dengan `verbatimModuleSyntax` enabled untuk type-safety maksimal.

## 📝 Development Notes

- **Type-only imports**: Gunakan `import type { }` untuk import types
- **UTC Timestamps**: Semua datetime di-convert ke UTC ISO string untuk PostgreSQL
- **API Endpoints**: Backend menggunakan capitalized resource names (`/Bookings`, `/Rooms`)
- **Error Boundaries**: Error handling di setiap async operation

## 🐛 Troubleshooting

### Build Errors

**TypeScript import errors:**
```typescript
// ❌ Wrong
import { Booking } from '../types';

// ✅ Correct
import type { Booking } from '../types';
```

**API Connection Issues:**
- Pastikan backend berjalan di `http://localhost:5195`
- Cek CORS configuration di backend
- Verifikasi endpoint capitalization

### Runtime Errors

**DateTime issues:**
- Pastikan datetime di-convert ke UTC: `new Date().toISOString()`
- Backend expects: `timestamp with time zone` (PostgreSQL)

## 📦 Build & Deployment

```bash
# Build untuk production
npm run build

# Output akan ada di folder `dist/`
# Deploy folder dist ke hosting pilihan Anda (Vercel, Netlify, dll)
```

## 👥 Team

AdniAlts - 2026

---

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
