// =====================
// GET CATEGORY TYPE / SEARCH FROM URL
// =====================
const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const searchKeyword = params.get("search");

// =====================
// DISPLAY NAME ON INTERFACE
// =====================
const CATEGORY_NAMES = {
    "kinh-te": "📘 Economics Books",
    "ky-nang": "📙 Life Skills",
    "phat-trien": "📗 Personal Development",
    "tam-ly": "📕 Psychology Books",
    "van-hoc": "📔 Literature Books",
    "thieu-nhi": "🧐 Children's Books",
};

// ===== FIX TITLE =====
if (searchKeyword) {
    document.getElementById("category-title").textContent =
        `🔍 Search results: "${searchKeyword}"`;
} else {
    document.getElementById("category-title").textContent =
        CATEGORY_NAMES[type] || "Book Categories";
}

// =====================
// LOAD book.json
// =====================
fetch("../Trangchu/book.json")
    .then(res => res.json())
    .then(data => {

        let filtered = [];

if (searchKeyword && searchKeyword.trim() !== "") {
    const keyword = searchKeyword.toLowerCase();

    filtered = data.filter(book =>
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword)
    );
} else if (type) {
    filtered = data.filter(book => book.category === type);
}

        if (filtered.length === 0) {
            document.getElementById("category-grid").innerHTML =
                "<p>No matching books found.</p>";
            return;
        }

        renderGrid(filtered);
    })
    .catch(err => console.error("Error:", err));

// =====================
// DISPLAY GRID
// =====================
function renderGrid(list) {
    const grid = document.getElementById("category-grid");
    grid.innerHTML = "";

    list.forEach(book => {
        const card = `
        <div class="book-card" onclick="openDetail(${book.id})">

            <div class="book-badges">
                ${book.tags ? book.tags.map(tag =>
                    `<span class="tag-hot">${tag}</span>`
                ).join("") : ""}
            </div>

            <img src="../Trangchu/${book.image}" class="book-img" alt="${book.title}">

            <div class="book-price">
                <span class="new-price">${book.price.toLocaleString()}đ</span>
            </div>

            <p class="author">${book.author}</p>
            <h3 class="title">${book.title}</h3>

        </div>
        `;
        grid.innerHTML += card;
    });
}

// =====================
// BOOK DETAILS
// =====================
function openDetail(id) {
    window.location.href = `../Chitiet/detail.html?id=${id}`;
}

// =========================
// SEARCH – HEADER (DON'T TOUCH OLD CODE)
// =========================
(function initCategorySearch() {

    let initialized = false;

    const observer = new MutationObserver(() => {
        if (initialized) return;

        const searchInput = document.getElementById("searchInput");
        const suggestBox = document.getElementById("suggestBox");
        const searchBtn = document.getElementById("searchBtn");

        if (!searchInput || !suggestBox || !searchBtn) return;

        initialized = true;
        observer.disconnect();

        let allBooks = [];

        fetch("../Trangchu/book.json")
            .then(res => res.json())
            .then(data => allBooks = data);

        searchInput.addEventListener("input", () => {
            const keyword = searchInput.value.toLowerCase().trim();

            if (!keyword) {
                suggestBox.style.display = "none";
                return;
            }

            const results = allBooks.filter(book =>
                book.title.toLowerCase().includes(keyword) ||
                book.author.toLowerCase().includes(keyword)
            );

            renderSuggest(results);
        });

        function renderSuggest(list) {
            if (list.length === 0) {
                suggestBox.style.display = "none";
                return;
            }

            suggestBox.innerHTML = list.map(book => `
                <a class="suggest-item" href="../Chitiet/detail.html?id=${book.id}">
                    <img src="../Trangchu/${book.image}">
                    <div class="suggest-info">
                        <b>${book.title}</b>
                        <span>${book.author}</span>
                    </div>
                </div>
            `).join("");

            suggestBox.style.display = "block";
        }

        document.addEventListener("click", e => {
            if (!e.target.closest(".search-bar")) {
                suggestBox.style.display = "none";
            }
        });

        // ===== FIX SEARCH BUTTON =====
        searchBtn.addEventListener("click", () => {
            const keyword = searchInput.value.trim();
            if (!keyword) return;
            window.location.href = `category.html?search=${encodeURIComponent(keyword)}`;
        });

        // ===== FIX ENTER =====
        searchInput.addEventListener("keypress", e => {
            if (e.key === "Enter") {
                searchBtn.click();
            }
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();

// =====================
// MEGA MENU HANDLER
// =====================
(function initMenuHandler() {
    let initialized = false;

    const observer = new MutationObserver(() => {
        if (initialized) return;

        const menuBtn = document.getElementById("menu-btn");
        const megaMenu = document.getElementById("mega-menu");
        const overlay = document.getElementById("menu-overlay");

        if (!menuBtn || !megaMenu || !overlay) return;

        initialized = true;
        observer.disconnect();

        menuBtn.onclick = () => {
            megaMenu.classList.toggle("active");
            overlay.classList.toggle("active");
        };

        overlay.onclick = () => {
            megaMenu.classList.remove("active");
            overlay.classList.remove("active");
        };

        // Close menu when clicking links
        const megaLinks = megaMenu.querySelectorAll("a");
        megaLinks.forEach(link => {
            link.addEventListener("click", () => {
                megaMenu.classList.remove("active");
                overlay.classList.remove("active");
            });
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();
