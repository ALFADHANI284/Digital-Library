// ================= INTERSECTION OBSERVER =================
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      observer.unobserve(e.target);
    }
  });
});

// ================= RENDER BUKU (INDEX – 5 SAJA) =================
function renderBooks() {
  const container = document.getElementById("booksContainer");

  // Cek container ada atau tidak
  if (!container) return;

  container.innerHTML = "";

  // 🔥 Ambil hanya 5 buku (rekomendasi)
  const recommendedBooks = books.slice(0, 7);

  recommendedBooks.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.cover}" alt="${book.title}" class="book-cover">
      <p class="book-title">${book.title}</p>
    `;

    // Klik → ke detail buku
    card.addEventListener("click", () => {
      window.location.href = `pages/detail.html?id=${book.id}`;
    });

    container.appendChild(card);

    // ⬅️ Observe SETELAH element dibuat
    observer.observe(card);
  });
}

// ================= GLOBAL SEARCH (INDEX) =================
const globalSearch = document.getElementById("globalSearch");

if (globalSearch) {
  globalSearch.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const keyword = globalSearch.value.trim();

      if (keyword !== "") {
        window.location.href =
          `pages/books.html?search=${encodeURIComponent(keyword)}`;
      }
    }
  });
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", renderBooks);
