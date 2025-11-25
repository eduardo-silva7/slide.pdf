let pdfDoc = null;
let currentPage = 1;
let totalPages = 0;
let pdfCanvas = document.getElementById("pdfCanvas");
let ctx = pdfCanvas.getContext("2d");

document.getElementById("pdfInput").addEventListener("change", async function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const fileURL = URL.createObjectURL(file);

    pdfDoc = await pdfjsLib.getDocument(fileURL).promise;
    totalPages = pdfDoc.numPages;
    currentPage = 1;

    renderPage(currentPage);
});

async function renderPage(pageNumber) {
    const page = await pdfDoc.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1.5 });

    pdfCanvas.height = viewport.height;
    pdfCanvas.width = viewport.width;

    const renderContext = {
        canvasContext: ctx,
        viewport: viewport
    };

    await page.render(renderContext).promise;

    document.getElementById("pageInfo").textContent =
        `Página ${currentPage} / ${totalPages}`;
}

document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentPage <= 1) return;
    currentPage--;
    renderPage(currentPage);
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentPage >= totalPages) return;
    currentPage++;
    renderPage(currentPage);
});