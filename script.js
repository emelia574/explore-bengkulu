
// ==================================
// PENCARIAN DAN FILTER DESTINASI
// ==================================

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const destinationCards = document.querySelectorAll(".destination-card");

const emptyMessage = document.getElementById("emptyMessage");


function filterDestinations() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    destinationCards.forEach(function(card) {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelector("p").textContent.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch =
            title.includes(searchValue) ||
            description.includes(searchValue);

        const matchesCategory =
            selectedCategory === "semua" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    emptyMessage.hidden = visibleCount !== 0;

}


// Event pencarian
searchInput.addEventListener("input", filterDestinations);


// Event filter kategori
categoryFilter.addEventListener("change", filterDestinations);


// ==================================
// DETAIL DESTINASI WISATA
// ==================================

function showDetail(title, description) {

    const modal = document.getElementById("detailModal");

    document.getElementById("modalTitle").textContent = title;

    document.getElementById("modalDescription").textContent = description;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ==================================
// MENUTUP DETAIL
// ==================================

function closeDetail() {

    const modal = document.getElementById("detailModal");

    modal.classList.remove("active");

    document.body.style.overflow = "auto";

}


// Menutup modal ketika klik area luar
document.getElementById("detailModal").addEventListener("click", function(event) {

    if (event.target === this) {

        closeDetail();

    }

});


// Menutup modal dengan tombol Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeDetail();

    }

});


// ==================================
// PESAN KONSOL
// ==================================

console.log("Explore Bengkulu berhasil dijalankan!");

console.log("Fitur pencarian aktif.");

console.log("Fitur filter kategori aktif.");

console.log("Fitur detail wisata aktif.");
