// ================= AMBIL ID DARI URL =================
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

// ================= CARI BUKU =================
const book = books.find(b => b.id == bookId);

// ================= VALIDASI =================
if (!book) {
  document.body.innerHTML = "<p style='text-align:center'>Buku tidak ditemukan</p>";
  throw new Error("Buku tidak ditemukan");
}

// ================= ISI DATA =================
document.getElementById("bookCover").src = book.cover;
document.getElementById("bookTitle").innerText = book.title;
document.getElementById("bookAuthor").innerText = book.author;
document.getElementById("bookCategory").innerText = book.category;
document.getElementById("bookStock").innerText = book.stock;
document.getElementById("bookDescription").innerText = book.description;

// ================= TOMBOL BACA =================
document.getElementById("readBtn").addEventListener("click", () => {
  window.location.href = `read.html?id=${book.id}`;
});
