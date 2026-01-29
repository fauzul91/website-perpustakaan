# 📚 Perpustakaan Digital

Website perpustakaan online yang elegan untuk peminjaman buku secara digital.

## 📁 Struktur File

```
perpustakaan-digital/
│
├── index.html          # Halaman beranda
├── books.html          # Katalog buku
├── borrowing.html      # Peminjaman aktif
├── history.html        # Riwayat peminjaman
│
├── styles.css          # Stylesheet utama
│
├── data.js            # Data buku perpustakaan
├── utils.js           # Fungsi utilitas
│
└── README.md          # File ini
```

## 🎨 Desain

Website ini menggunakan desain yang **clean dan elegan** dengan:
- **Warna Utama**: Putih & Biru Tua (#1e3a5f)
- **Tipografi**: Segoe UI (sans-serif)
- **Layout**: Grid system yang responsive
- **Style**: Minimalis, modern, profesional

## ✨ Fitur

### 1. **Halaman Beranda (index.html)**
- Hero section dengan CTA
- Informasi layanan perpustakaan
- Statistik peminjaman real-time
- Panduan cara meminjam buku

### 2. **Katalog Buku (books.html)**
- Grid display 30 buku
- Filter berdasarkan kategori
- Pencarian berdasarkan judul/penulis
- Status ketersediaan buku
- Modal peminjaman dengan formulir

### 3. **Peminjaman Saya (borrowing.html)**
- Daftar buku yang sedang dipinjam
- Status dan countdown jatuh tempo
- Fitur perpanjang peminjaman
- Fitur pengembalian buku

### 4. **Riwayat (history.html)**
- Semua riwayat peminjaman
- Filter berdasarkan status
- Detail lengkap setiap peminjaman
- Opsi hapus riwayat

## 📦 Data & Storage

### LocalStorage Structure

```javascript
// Key: 'borrowings'
{
    id: timestamp,              // ID unik
    bookId: number,            // ID buku
    bookTitle: string,         // Judul
    bookAuthor: string,        // Penulis
    bookCover: emoji,          // Cover
    borrowerName: string,      // Nama peminjam
    borrowerEmail: string,     // Email
    borrowerPhone: string,     // Telepon
    duration: number,          // Durasi (hari)
    notes: string,            // Catatan
    borrowDate: ISO string,   // Tgl pinjam
    dueDate: ISO string,      // Jatuh tempo
    returnDate: ISO string,   // Tgl kembali
    status: 'active'|'returned'
}
```

### Data Buku

Total **30 buku** dalam 6 kategori:
- **Fiksi** (5 buku)
- **Non-Fiksi** (5 buku)
- **Sains** (5 buku)
- **Sejarah** (5 buku)
- **Teknologi** (5 buku)
- **Bisnis** (5 buku)

## 🔧 Fungsi Utama

### data.js
```javascript
getBookById(id)           // Ambil buku by ID
getBooksByCategory(cat)   // Filter by kategori
searchBooks(term)         // Cari buku
```

### utils.js
```javascript
// Peminjaman
saveBorrowing(borrowing)      // Simpan peminjaman
getAllBorrowings()            // Semua peminjaman
getActiveBorrowings()         // Peminjaman aktif
returnBook(id)                // Kembalikan buku
extendBorrowing(id, days)     // Perpanjang

// Utilitas
checkBookAvailability(bookId) // Cek tersedia
calculateDueDate(days)        // Hitung jatuh tempo
formatDate(isoDate)           // Format tanggal
getBorrowingStats()           // Statistik
getOverdueBorrowings()        // Cek terlambat
calculateLateFee(dueDate)     // Hitung denda
```

## 🚀 Cara Menggunakan

### Untuk User:

1. **Buka** `index.html` di browser
2. **Klik** "Jelajahi Koleksi" atau menu "Katalog Buku"
3. **Cari** buku yang ingin dipinjam
4. **Klik** tombol "Pinjam Buku"
5. **Isi** formulir peminjaman:
   - Nama lengkap
   - Email
   - Nomor telepon
   - Durasi peminjaman (3, 7, atau 14 hari)
   - Catatan (opsional)
6. **Konfirmasi** peminjaman
7. **Lihat** peminjaman di menu "Peminjaman Saya"
8. **Kelola** peminjaman (perpanjang atau kembalikan)

### Untuk Developer:

#### Menambah Buku Baru
Edit `data.js`:
```javascript
{
    id: 31,                    // ID unik berikutnya
    title: "Judul Buku",
    author: "Nama Penulis",
    category: "Kategori",      // Sesuai kategori yang ada
    cover: "📕"               // Emoji cover
}
```

#### Mengubah Warna
Edit `styles.css`, bagian `:root`:
```css
:root {
    --primary-color: #1e3a5f;  /* Warna utama */
    --primary-light: #2c5282;  /* Warna terang */
    --accent-color: #3182ce;   /* Warna aksen */
}
```

#### Menambah Kategori Baru
1. Tambah buku dengan kategori baru di `data.js`
2. Tambah option di filter di `books.html`:
```html
<option value="KategoriBaru">Kategori Baru</option>
```

#### Mengubah Durasi Peminjaman
Edit di `books.html` dan `borrowing.html`:
```html
<select id="borrowDuration">
    <option value="5">5 Hari</option>
    <option value="10">10 Hari</option>
    <option value="21">21 Hari</option>
</select>
```

## 📱 Responsive Design

Website fully responsive untuk:
- **Desktop** (> 768px): Full layout dengan sidebar
- **Tablet** (481px - 768px): Adapted grid
- **Mobile** (≤ 480px): Single column, touch-friendly

## 🎯 Alur Pengguna

```
Beranda
  ↓
Katalog Buku → Cari/Filter → Pilih Buku
  ↓
Modal Peminjaman → Isi Form → Konfirmasi
  ↓
Peminjaman Saya → Kelola (Perpanjang/Kembalikan)
  ↓
Riwayat → Lihat Semua Peminjaman
```

## 🔐 Validasi

### Form Peminjaman:
- ✅ Nama: Required
- ✅ Email: Required, valid format
- ✅ Telepon: Required
- ✅ Durasi: Required, pilihan terbatas
- ✅ Catatan: Optional

### Business Rules:
- Satu buku hanya bisa dipinjam 1 orang di waktu bersamaan
- Durasi maksimal: 14 hari
- Perpanjangan bisa dilakukan sebelum jatuh tempo
- Status otomatis berubah saat dikembalikan

## 🎨 Komponen UI

### Cards
- Info cards (homepage)
- Book cards (katalog)
- Borrowing cards (peminjaman)
- History cards (riwayat)

### Modals
- Borrow modal (peminjaman)
- Return modal (pengembalian)
- Extend modal (perpanjangan)

### Badges
- Availability badge (tersedia/tidak)
- Status badge (normal/warning/overdue)

### Buttons
- Primary (CTA utama)
- Secondary (aksi sekunder)
- Small variants (dalam card)

## 🔔 Status & Notifikasi

### Status Peminjaman:
- 🟢 **Normal**: Tersisa > 3 hari
- 🟡 **Warning**: Tersisa 1-3 hari
- 🔴 **Overdue**: Sudah lewat jatuh tempo

### Notifikasi:
- Alert saat berhasil pinjam
- Alert saat berhasil kembalikan
- Alert saat berhasil perpanjang
- Confirm dialog untuk penghapusan

## 📊 Statistik

Homepage menampilkan:
- Total buku di katalog
- Jumlah peminjaman aktif
- Total peminjaman sepanjang waktu

## 🛠️ Troubleshooting

**Q: Buku tidak muncul setelah pencarian?**  
A: Pastikan kata kunci sesuai dengan judul atau penulis yang ada di data

**Q: Tidak bisa meminjam buku?**  
A: Cek apakah buku sedang dipinjam (badge "Sedang Dipinjam")

**Q: Data hilang setelah refresh?**  
A: Pastikan browser mendukung localStorage dan tidak dalam mode private/incognito

**Q: Statistik tidak update?**  
A: Refresh halaman atau clear cache browser

## 💡 Tips Penggunaan

1. **Bookmark halaman** untuk akses cepat
2. **Set reminder** untuk tanggal jatuh tempo
3. **Perpanjang lebih awal** jika masih butuh buku
4. **Catat** nomor peminjaman untuk referensi
5. **Hapus riwayat** secara berkala untuk performa

## 📝 Catatan

- Website ini menggunakan localStorage, data tersimpan di browser
- Tidak ada koneksi ke server/database
- Data akan hilang jika localStorage di-clear
- Cocok untuk pembelajaran dan demo
- Untuk produksi, perlu backend dan database

## 🎓 Pembelajaran

Website ini cocok untuk belajar:
- HTML semantic
- CSS Grid & Flexbox
- JavaScript DOM manipulation
- LocalStorage API
- Form validation
- Modal implementation
- Responsive design
- Clean code practices

---

Dibuat dengan ❤️ untuk pembelajaran web development

Selamat mencoba! 📚✨
