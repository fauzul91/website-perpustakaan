// ==========================================
// Fungsi Utilitas Perpustakaan
// ==========================================

function saveBorrowing(borrowing) {
  let borrowings = JSON.parse(localStorage.getItem("borrowings") || "[]");
  borrowings.push(borrowing);
  localStorage.setItem("borrowings", JSON.stringify(borrowings));
}

function getAllBorrowings() {
  return JSON.parse(localStorage.getItem("borrowings") || "[]");
}

function getActiveBorrowings() {
  const borrowings = getAllBorrowings();
  return borrowings.filter((b) => b.status === "active");
}

function getReturnedBorrowings() {
  const borrowings = getAllBorrowings();
  return borrowings.filter((b) => b.status === "returned");
}

function returnBook(borrowingId) {
  let borrowings = getAllBorrowings();
  const index = borrowings.findIndex((b) => b.id === borrowingId);

  if (index !== -1) {
    borrowings[index].status = "returned";
    borrowings[index].returnDate = new Date().toISOString();
    localStorage.setItem("borrowings", JSON.stringify(borrowings));
  }
}

function extendBorrowing(borrowingId, additionalDays) {
  let borrowings = getAllBorrowings();
  const index = borrowings.findIndex((b) => b.id === borrowingId);

  if (index !== -1) {
    const currentDueDate = new Date(borrowings[index].dueDate);
    currentDueDate.setDate(currentDueDate.getDate() + additionalDays);
    borrowings[index].dueDate = currentDueDate.toISOString();
    borrowings[index].duration += additionalDays;
    localStorage.setItem("borrowings", JSON.stringify(borrowings));
  }
}

function checkBookAvailability(bookId) {
  const activeBorrowings = getActiveBorrowings();
  const isBorrowed = activeBorrowings.some((b) => b.bookId === bookId);
  return !isBorrowed;
}

function calculateDueDate(days) {
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + days);
  return dueDate.toISOString();
}

function formatDate(isoDate) {
  const date = new Date(isoDate);
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("id-ID", options);
}

function getBorrowingStats() {
  const allBorrowings = getAllBorrowings();
  const activeBorrowings = getActiveBorrowings();

  return {
    total: allBorrowings.length,
    active: activeBorrowings.length,
    returned: allBorrowings.length - activeBorrowings.length,
  };
}

function getBorrowingById(borrowingId) {
  const borrowings = getAllBorrowings();
  return borrowings.find((b) => b.id === borrowingId) || null;
}

function clearAllBorrowings() {
  localStorage.removeItem("borrowings");
}

function getUpcomingDueBorrowings(days = 3) {
  const activeBorrowings = getActiveBorrowings();
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + days);

  return activeBorrowings.filter((b) => {
    const dueDate = new Date(b.dueDate);
    return dueDate >= today && dueDate <= futureDate;
  });
}

function getOverdueBorrowings() {
  const activeBorrowings = getActiveBorrowings();
  const today = new Date();

  return activeBorrowings.filter((b) => {
    const dueDate = new Date(b.dueDate);
    return dueDate < today;
  });
}

function calculateLateFee(dueDateISO) {
  const dueDate = new Date(dueDateISO);
  const today = new Date();
  const diffTime = today - dueDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 0;

  // Denda Rp 1000 per hari
  return diffDays * 1000;
}

// ==========================================
// PENJELASAN STRUKTUR DATA
// ==========================================

/*
Struktur data peminjaman di localStorage:

borrowings: [
    {
        id: 1234567890,                    // Timestamp sebagai ID unik
        bookId: 1,                         // ID buku yang dipinjam
        bookTitle: "Laskar Pelangi",       // Judul buku
        bookAuthor: "Andrea Hirata",       // Penulis buku
        bookCover: "📖",                   // Emoji cover buku
        borrowerName: "John Doe",          // Nama peminjam
        borrowerEmail: "john@email.com",   // Email peminjam
        borrowerPhone: "08123456789",      // Nomor telepon
        duration: 7,                       // Durasi peminjaman (hari)
        notes: "Catatan opsional",         // Catatan
        borrowDate: "2024-01-29T10:00:00Z", // Tanggal pinjam (ISO)
        dueDate: "2024-02-05T10:00:00Z",   // Tanggal jatuh tempo (ISO)
        returnDate: "2024-02-04T15:30:00Z", // Tanggal kembali (jika sudah dikembalikan)
        status: "active" atau "returned"    // Status peminjaman
    },
    // ... peminjaman lainnya
]

Tips penggunaan:
1. Semua tanggal disimpan dalam format ISO string untuk konsistensi
2. Status 'active' = masih dipinjam, 'returned' = sudah dikembalikan
3. ID menggunakan timestamp untuk memastikan unik
4. Data disimpan sebagai JSON string di localStorage
*/
