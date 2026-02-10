# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-10

### Added

#### Daftar Peminjaman (Booking List)
- Tampilan tabel lengkap untuk semua data peminjaman
- Kolom: ID, Nama Peminjam, ID Peminjam, Ruangan, Kode Ruangan, Tujuan, Waktu Mulai, Waktu Selesai, Status, Aksi
- Format tanggal dalam bahasa Indonesia (toLocaleString)
- Status badge dengan color coding:
  - 🟡 Pending - Yellow
  - 🟢 Approved - Green
  - 🔴 Rejected - Red
- Loading state dengan indikator "Memuat data..."
- Error state dengan tombol "Coba Lagi"
- Empty state untuk data kosong
- Refresh button untuk reload data manual
- Footer counter menampilkan total peminjaman

#### Pencarian & Filter
- Search box untuk mencari berdasarkan:
  - ID Booking (exact match atau partial)
  - Nama Peminjam (case-insensitive)
- Filter dropdown untuk status:
  - Semua
  - Pending
  - Approved
  - Rejected
- Clear button (✕) di dalam search box
- "Reset Filter" button untuk hapus semua filter sekaligus
- Filter info counter: "Menampilkan X dari Y peminjaman"
- Empty state khusus ketika tidak ada hasil pencarian/filter
- Real-time filtering tanpa submit button

#### Form Peminjaman Baru
- Form input untuk membuat peminjaman baru dengan field:
  - Nama Peminjam (text input)
  - ID Peminjam (text input)
  - Ruangan (dropdown - fetch dari API)
  - Tujuan Peminjaman (textarea)
  - Waktu Mulai (datetime-local)
  - Waktu Selesai (datetime-local)
- Validasi komprehensif:
  - Semua field wajib diisi
  - Waktu selesai harus lebih dari waktu mulai
  - Notifikasi error spesifik untuk setiap validasi
- Auto-convert datetime ke UTC ISO format untuk PostgreSQL
- Loading state saat submit
- Success notification setelah berhasil
- Auto-redirect ke daftar peminjaman setelah sukses
- Cancel button untuk kembali ke daftar
- Responsive form layout

#### Detail & Status Management
- Halaman detail peminjaman dengan informasi lengkap:
  - ID Booking
  - Nama & ID Peminjam
  - Informasi Ruangan (Nama & Kode)
  - Tujuan Peminjaman
  - Waktu Mulai & Selesai (formatted)
  - Status dengan badge
- Action buttons:
  - ✅ "Approve" - Ubah status menjadi Approved
  - ❌ "Reject" - Ubah status menjadi Rejected
  - 🗑️ "Hapus Peminjaman" - Delete booking
- Konfirmasi dialog sebelum approve/reject/delete
- Button status hanya muncul ketika status masih Pending
- Loading state untuk setiap aksi
- Error handling dengan notifikasi
- Back button untuk kembali ke daftar
- Auto-redirect setelah delete berhasil

#### Navigasi & Routing
- React Router DOM integration
- Navigation bar dengan links:
  - Home / Daftar Peminjaman
  - Tambah Peminjaman
- Route structure:
  - `/` - Booking List
  - `/booking/new` - Booking Form
  - `/booking/:id` - Booking Detail
- Active link highlighting
- Programmatic navigation (useNavigate)
- URL parameters untuk detail page

#### API Integration
- Axios configuration dengan base URL
- Service layer (bookingService.ts) dengan fungsi:
  - `getAllBookings()` - GET /api/Bookings
  - `getBookingById(id)` - GET /api/Bookings/{id}
  - `createBooking(data)` - POST /api/Bookings
  - `updateBookingStatus(id, status)` - PUT /api/Bookings/{id}/status
  - `deleteBooking(id)` - DELETE /api/Bookings/{id}
- Room service untuk fetch dropdown data
- Error handling di setiap API call
- TypeScript types untuk type safety

#### UI/UX Improvements
- Clean dan modern design
- Responsive layout untuk mobile & desktop
- Consistent color scheme
- Hover effects pada buttons dan table rows
- Smooth transitions
- Accessible form labels
- Clear error messages
- Visual feedback untuk user actions

### Fixed

#### TypeScript Configuration
- Fixed import errors dengan type-only imports (`import type { }`)
- Enabled `verbatimModuleSyntax` compatibility
- Proper type definitions untuk semua components

#### API Integration
- Fixed HTTPS/HTTP mismatch (gunakan HTTP untuk localhost)
- Fixed case sensitivity: `/bookings` → `/Bookings`, `/rooms` → `/Rooms`
- Fixed endpoint capitalization di semua service calls

#### DateTime Handling
- Fixed PostgreSQL timestamp compatibility
- Convert semua datetime ke UTC ISO string
- Format display datetime sesuai locale Indonesia

#### Styling Issues
- Removed dark theme dari index.css (background hitam)
- Fixed table overflow dengan horizontal scroll
- Fixed form width untuk better UX
- Improved button spacing dan alignment

#### File Corruption
- Recovered BookingList.tsx dari syntax errors
- Rewrote file dengan search & filter functionality
- Fixed malformed JSX tags

### Technical Details

#### Dependencies
- react: ^19.2.0
- react-dom: ^19.2.0
- react-router-dom: ^7.13.0
- axios: ^1.13.5
- typescript: ~5.9.3
- vite: ^7.3.1

#### Backend Integration
- Backend API: ASP.NET Core
- Base URL: http://localhost:5195/api
- Database: PostgreSQL dengan timezone-aware timestamps

#### Code Quality
- TypeScript strict mode enabled
- ESLint configuration
- Type safety untuk semua props & state
- Consistent code style
- Error boundaries
- Loading states
- Empty states

### Known Issues
None - All features working as expected ✨

---

## [Unreleased]

### Planned Features
- User authentication & authorization
- Booking calendar view
- Email notifications
- Export data (PDF/Excel)
- Booking history & logs
- Advanced analytics dashboard
- Multiple room selection
- Recurring bookings
- Room availability checker
- Mobile app version

---

**Note:** This is the first stable release of RoomHub Frontend. All core features are implemented and tested.
