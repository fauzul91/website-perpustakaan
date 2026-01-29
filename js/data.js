// ==========================================
// DATA.JS - Data Buku Perpustakaan
// ==========================================

/**
 * Data buku berisi semua buku yang tersedia di perpustakaan
 * Setiap buku memiliki:
 * - id: ID unik buku
 * - title: Judul buku
 * - author: Penulis
 * - category: Kategori buku
 * - cover: Emoji sebagai cover buku
 */

const books = [
  // Kategori: Fiksi
  {
    id: 1,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Fiksi",
    cover: "📖",
  },
  {
    id: 2,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    category: "Fiksi",
    cover: "📚",
  },
  {
    id: 3,
    title: "Ronggeng Dukuh Paruk",
    author: "Ahmad Tohari",
    category: "Fiksi",
    cover: "📕",
  },
  {
    id: 4,
    title: "Negeri 5 Menara",
    author: "Ahmad Fuadi",
    category: "Fiksi",
    cover: "📗",
  },
  {
    id: 5,
    title: "Perahu Kertas",
    author: "Dee Lestari",
    category: "Fiksi",
    cover: "📘",
  },

  // Kategori: Non-Fiksi
  {
    id: 6,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    category: "Non-Fiksi",
    cover: "📙",
  },
  {
    id: 7,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Non-Fiksi",
    cover: "📔",
  },
  {
    id: 8,
    title: "The Art of Thinking Clearly",
    author: "Rolf Dobelli",
    category: "Non-Fiksi",
    cover: "📓",
  },
  {
    id: 9,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    category: "Non-Fiksi",
    cover: "📒",
  },
  {
    id: 10,
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    category: "Non-Fiksi",
    cover: "📖",
  },

  // Kategori: Sains
  {
    id: 11,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Sains",
    cover: "🔬",
  },
  {
    id: 12,
    title: "The Selfish Gene",
    author: "Richard Dawkins",
    category: "Sains",
    cover: "🧬",
  },
  {
    id: 13,
    title: "Cosmos",
    author: "Carl Sagan",
    category: "Sains",
    cover: "🌌",
  },
  {
    id: 14,
    title: "The Origin of Species",
    author: "Charles Darwin",
    category: "Sains",
    cover: "🦎",
  },
  {
    id: 15,
    title: "Astrophysics for People in a Hurry",
    author: "Neil deGrasse Tyson",
    category: "Sains",
    cover: "🌟",
  },

  // Kategori: Sejarah
  {
    id: 16,
    title: "Sejarah Dunia yang Disembunyikan",
    author: "Jonathan Black",
    category: "Sejarah",
    cover: "🏛️",
  },
  {
    id: 17,
    title: "Guns, Germs, and Steel",
    author: "Jared Diamond",
    category: "Sejarah",
    cover: "⚔️",
  },
  {
    id: 18,
    title: "The Silk Roads",
    author: "Peter Frankopan",
    category: "Sejarah",
    cover: "🗺️",
  },
  {
    id: 19,
    title: "Indonesia dalam Arus Sejarah",
    author: "Tim Penulis",
    category: "Sejarah",
    cover: "🇮🇩",
  },
  {
    id: 20,
    title: "1491: New Revelations of the Americas",
    author: "Charles C. Mann",
    category: "Sejarah",
    cover: "🌎",
  },

  // Kategori: Teknologi
  {
    id: 21,
    title: "The Innovators",
    author: "Walter Isaacson",
    category: "Teknologi",
    cover: "💻",
  },
  {
    id: 22,
    title: "Steve Jobs",
    author: "Walter Isaacson",
    category: "Teknologi",
    cover: "📱",
  },
  {
    id: 23,
    title: "The Code Breaker",
    author: "Walter Isaacson",
    category: "Teknologi",
    cover: "🧪",
  },
  {
    id: 24,
    title: "AI Superpowers",
    author: "Kai-Fu Lee",
    category: "Teknologi",
    cover: "🤖",
  },
  {
    id: 25,
    title: "The Second Machine Age",
    author: "Erik Brynjolfsson",
    category: "Teknologi",
    cover: "⚙️",
  },

  // Kategori: Bisnis
  {
    id: 26,
    title: "Zero to One",
    author: "Peter Thiel",
    category: "Bisnis",
    cover: "💼",
  },
  {
    id: 27,
    title: "The Lean Startup",
    author: "Eric Ries",
    category: "Bisnis",
    cover: "🚀",
  },
  {
    id: 28,
    title: "Good to Great",
    author: "Jim Collins",
    category: "Bisnis",
    cover: "📊",
  },
  {
    id: 29,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Bisnis",
    cover: "💰",
  },
  {
    id: 30,
    title: "The $100 Startup",
    author: "Chris Guillebeau",
    category: "Bisnis",
    cover: "💡",
  },
];

function getBookById(id) {
  return books.find((book) => book.id === id) || null;
}

function getBooksByCategory(category) {
  if (category === "all") return books;
  return books.filter((book) => book.category === category);
}

function searchBooks(searchTerm) {
  const term = searchTerm.toLowerCase();
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term),
  );
}
