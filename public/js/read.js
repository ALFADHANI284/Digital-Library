// ================= GET BOOK =================
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

const book = books.find(b => b.id == bookId);
if (!book) {
  document.body.innerHTML = "<p>Buku tidak ditemukan</p>";
  throw new Error("Buku tidak ditemukan");
}

document.getElementById("readBookTitle").innerText = book.title;

// ================= PDF.JS SETUP =================
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

let pdfDoc = null;
let pageNum = 1;
let pageCount = 0;

// 🔥 SCALE SYSTEM
let baseScale = 1;     // fit-to-height scale (DITETAPKAN SEKALI)
let zoomScale = 1;     // user zoom factor

const MIN_ZOOM = 0.7;
const MAX_ZOOM = 2.5;

const canvas = document.getElementById("pdfCanvas");
const ctx = canvas.getContext("2d");
const container = document.querySelector(".pdf-container");

// ================= CALCULATE BASE SCALE =================
function calculateBaseScale(page) {
  const viewport = page.getViewport({ scale: 1 });
  const containerHeight = container.clientHeight;
  return containerHeight / viewport.height;
}

// ================= RENDER PAGE =================
function renderPage(num) {
  pdfDoc.getPage(num).then(page => {
    // Hitung baseScale hanya sekali
    if (!baseScale || pageNum === 1) {
      baseScale = calculateBaseScale(page);
    }

    const finalScale = baseScale * zoomScale;
    const viewport = page.getViewport({ scale: finalScale });

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    page.render({
      canvasContext: ctx,
      viewport: viewport
    });

    document.getElementById("pageInfo").innerText =
      `Halaman ${pageNum} / ${pageCount}`;

    document.getElementById("prevPage").disabled = pageNum <= 1;
    document.getElementById("nextPage").disabled = pageNum >= pageCount;
  });
}

// ================= LOAD PDF =================
pdfjsLib.getDocument(book.file).promise.then(pdf => {
  pdfDoc = pdf;
  pageCount = pdf.numPages;
  renderPage(pageNum);
});

// ================= PAGE CONTROLS =================
document.getElementById("prevPage").addEventListener("click", () => {
  if (pageNum > 1) {
    pageNum--;
    renderPage(pageNum);
  }
});

document.getElementById("nextPage").addEventListener("click", () => {
  if (pageNum < pageCount) {
    pageNum++;
    renderPage(pageNum);
  }
});

// ================= ZOOM CONTROLS =================
document.getElementById("zoomIn").addEventListener("click", () => {
  if (zoomScale < MAX_ZOOM) {
    zoomScale += 0.15;
    renderPage(pageNum);
  }
});

document.getElementById("zoomOut").addEventListener("click", () => {
  if (zoomScale > MIN_ZOOM) {
    zoomScale -= 0.15;
    renderPage(pageNum);
  }
});

// ================= BASIC PROTECTION =================
document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("keydown", e => {
  if (e.ctrlKey && ["c", "p", "s"].includes(e.key.toLowerCase())) {
    e.preventDefault();
  }
});
document.getElementById("kembaliBtn").addEventListener("click", () => {
window.location.href = `detail.html?id=${book.id}`;});