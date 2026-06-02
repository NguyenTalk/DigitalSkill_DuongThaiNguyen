// ==========================
// REMOVE VIETNAMESE TONE MARKS
// ==========================
function removeVietnameseTones(str) {
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase();
}

// Initialize search when DOM is ready
function initSearch() {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const suggestBox = document.getElementById("suggestBox");

    // If page does NOT have search, skip it
    if (!searchInput || !searchBtn || !suggestBox) return;

    // ==========================
    // CLOSE SUGGEST BOX WHEN CLICKING OUTSIDE
    // ==========================
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-wrapper") && !e.target.closest("#searchInput")) {
            suggestBox.classList.remove("active");
            suggestBox.style.display = "none";
        }
    });

    // Close when pressing Escape
    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            suggestBox.classList.remove("active");
            suggestBox.style.display = "none";
        }
    });

    // ==========================
    // SUGGESTIONS WHILE TYPING
    // ==========================
    searchInput.addEventListener("input", () => {
        const keyword = removeVietnameseTones(searchInput.value.trim());

        if (!keyword) {
            suggestBox.innerHTML = "";
            suggestBox.classList.remove("active");
            suggestBox.style.display = "none";
            return;
        }

        fetch("/Trangchu/book.json")
            .then(res => res.json())
            .then(data => {
                const results = data.filter(book =>
                    removeVietnameseTones(book.title).includes(keyword) ||
                    removeVietnameseTones(book.author).includes(keyword)
                );

                suggestBox.innerHTML = "";

                if (results.length === 0) {
                    suggestBox.classList.remove("active");
                    suggestBox.style.display = "none";
                    return;
                }

                results.slice(0, 8).forEach(book => {
                    const div = document.createElement("div");
                    div.className = "suggest-item";

                    div.innerHTML = `
                        <img src="/Trangchu/${book.image}" alt="${book.title}">
                        <div class="suggest-info">
                            <div class="suggest-title">${book.title}</div>
                            <div class="suggest-author">${book.author}</div>
                        </div>
                    `;

                    div.addEventListener("click", () => {
                        window.location.href = `../Chitiet/detail.html?id=${book.id}`;
                    });

                    suggestBox.appendChild(div);
                });

                suggestBox.classList.add("active");
                suggestBox.style.display = "block";
            });
    });

    // ==========================
    // SEARCH (ENTER + BUTTON)
    // ==========================
    function goSearch() {
        const keyword = searchInput.value.trim();
        if (!keyword) return;

        suggestBox.classList.remove("active");
        suggestBox.style.display = "none";
        window.location.href =
            `../Danhmuc/category.html?search=${encodeURIComponent(keyword)}`;
    }

    searchBtn.addEventListener("click", goSearch);

    searchInput.addEventListener("keydown", e => {
        if (e.key === "Enter") goSearch();
    });
}

// Call initSearch when DOM is ready or immediately if already loaded
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSearch);
} else {
    initSearch();
}
