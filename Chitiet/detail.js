// detail.js

// =====================
// FUNCTION CHECK LOGIN STATUS
// =====================

function checkLoginStatus() {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");

    const userInfo = document.getElementById("userInfo");
    const nameDisplay = document.getElementById("nameDisplay");

    const logoutBtn = document.getElementById("logoutBtn");

    if (token && username) {
        // Already logged in
        if (loginBtn) loginBtn.style.display = "none";
        if (registerBtn) registerBtn.style.display = "none";

        if (userInfo) userInfo.style.display = "inline-block";
        if (nameDisplay) nameDisplay.textContent = username;

        if (logoutBtn) {
            logoutBtn.style.display = "inline-block";
            logoutBtn.onclick = function (e) {
                e.preventDefault();
                localStorage.removeItem("token");
                localStorage.removeItem("username");
                alert("Logged out successfully!");
                window.location.reload();
            };
        }
    } else {
        // Not logged in
        if (loginBtn) loginBtn.style.display = "inline-block";
        if (registerBtn) registerBtn.style.display = "inline-block";
        if (userInfo) userInfo.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "none";
    }
}

// =====================
// SHARED CART MANAGEMENT FUNCTIONS
// =====================

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Function called to update book quantity on header
function updateCartCount() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartLink = document.getElementById("cartLink");
    if (cartLink) {
        cartLink.textContent = `Shopping Cart (${totalCount})`;
    }
}

// Function Add to cart
function addToCart(book) {
    let cart = getCart();
    const existingItemIndex = cart.findIndex(item => item.id === book.id);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
        // Backward-compatible: add author if cart didn't have it before
        if (!cart[existingItemIndex].author && book.author) {
            cart[existingItemIndex].author = book.author;
        }
    } else {
        // Get required fields to save to cart
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author || "",
            price: book.price,
            image: book.image,
            quantity: 1
        });
    }

    saveCart(cart);
    alert(`${book.title} has been added to cart!`);
    
    // Update quantity on Header right after adding
    updateCartCount(); 

    // You can redirect to cart page after adding
    // window.location.href = "../Giohang/cart.html";
}


// Check login status when page loads
checkLoginStatus();

// =====================
// LOAD DATA AND ATTACH EVENTS
// =====================

// Get book id from URL: detail.html?id=2
const params = new URLSearchParams(window.location.search);
const bookId = parseInt(params.get("id"));

fetch("../Trangchu/book.json")
  .then(res => res.json())
  .then(data => {
    const book = data.find(b => b.id === bookId);
    
    if (!book) {
      document.querySelector(".detail-right").innerHTML = "<p>Book not found.</p>";
      return;
    }

    // Format price
    const formattedPrice = book.price.toLocaleString('vi-VN') + ' VNĐ';

    // Assign data to DOM
    const img = document.getElementById("book-image");
    // Image path must be ../Trangchu/images/...
    img.src = `../Trangchu/${book.image}`; 
    img.alt = book.title;

    document.getElementById("book-title").textContent = book.title;
    document.getElementById("book-author").textContent = book.author;
    document.getElementById("book-price").textContent = formattedPrice;
    document.getElementById("book-rating").textContent = book.rating;
    document.getElementById("book-sold").textContent = book.sold;
    document.getElementById("book-description").textContent = book.description;
    document.getElementById("book-detail").textContent = book.detail || "No detailed information available.";

    // Nút thêm vào giỏ hàng
    document.getElementById("add-to-cart").onclick = () => {
        addToCart(book);
    };

    // Cập nhật số lượng giỏ hàng trên header
    updateCartCount();
  })
  .catch(error => {
      console.error("Error loading book details:", error);
      document.querySelector(".detail-right").innerHTML = "<p>An error occurred while loading data.</p>";
  });