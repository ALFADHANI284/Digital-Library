// ================= ELEMENT =================
const grid = document.getElementById("booksGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
// ================= GET QUERY SEARCH =================
const params = new URLSearchParams(window.location.search);
const querySearch = params.get("search");


// ================= RENDER BOOKS =================
function renderBooks(data) {
  grid.innerHTML = "";

  if (data.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  data.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <div class="book-cover"><img src="${book.cover}" alt="${book.title}"></div>
      <p class="book-title">${book.title}</p>
      <small>${book.author}</small>
    `;

    card.addEventListener("click", () => {
      window.location.href = `detail.html?id=${book.id}`;
    });

    grid.appendChild(card);
  });
}

// ================= SEARCH =================
function handleSearch() {
  const keyword = searchInput.value.toLowerCase();

  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword)
  );

  renderBooks(filtered);
}

// ================= INIT =================
// ================= INIT =================
if (querySearch) {
  const keyword = querySearch.toLowerCase();

  // isi search bar
  searchInput.value = querySearch;

  // filter data
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword)
  );

  renderBooks(filtered);
} else {
  renderBooks(books);
}

// tetap aktif untuk search manual
searchInput.addEventListener("input", handleSearch);