// ===================================
// GLOBAL FUNCTIONS (Format & LocalStorage)
// ===================================

/**
 * Format currency: 120000 -> 120,000₫
 * @param {number} number - Amount to format
 */
function formatCurrency(number) {
    if (typeof number !== 'number' || isNaN(number)) {
        return '0đ';
    }
    // Sử dụng toLocaleString để định dạng dấu phân cách hàng nghìn
    return number.toLocaleString('vi-VN') + 'đ';
}

/**
 * Get cart list from LocalStorage
 * @returns {Array} List of products in cart
 */
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

/**
 * Save cart list to LocalStorage
 * @param {Array} cart - New product list
 */
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

/**
 * Update product quantity on Cart icon (Header)
 */
window.updateCartCount = function() {
    const cart = getCart();
    // Calculate total number of products (example: 2 copies A + 3 copies B = 5 products)
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartLink = document.getElementById("cartLink");
    if (cartLink) {
        cartLink.textContent = `Shopping Cart (${totalCount})`;
    }
}

// ===================================
// CART PROCESSING LOGIC
// ===================================

/**
 * Create HTML for each product in cart
 * @param {Object} item - Product information
 */
function createCartItemHTML(item) {
    const itemTotalPrice = item.price * item.quantity;
    
    // Lưu ý: Đường dẫn ảnh cần được điều chỉnh nếu bạn đang ở thư mục Giohang
    // If image is in Trangchu/images/ folder, path must be ../Trangchu/images/
    return `
        <div class="cart-item" data-id="${item.id}">
            <img src="../Trangchu/${item.image}" class="item-image item-image-link" alt="${item.title}">
            
            <div class="item-info">
                <h4 class="item-title">${item.title}</h4>
                <p class="item-price">Price: ${formatCurrency(item.price)}</p>
            </div>
            
            <div class="item-quantity-control">
                <button class="quantity-btn decrease-btn" data-id="${item.id}">-</button>
                <input 
                    type="number" 
                    class="quantity-input" 
                    value="${item.quantity}" 
                    min="1" 
                    data-id="${item.id}"
                >
                <button class="quantity-btn increase-btn" data-id="${item.id}">+</button>
            </div>
            
            <span class="item-total-price">${formatCurrency(itemTotalPrice)}</span>
            
            <button class="remove-item-btn" data-id="${item.id}">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `;
}

/**
 * Update subtotal and total
 * @param {Array} cart - List of products
 */
function updateSummary(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const subtotalElement = document.getElementById("subtotal-amount");
    const totalElement = document.getElementById("total-amount");

    if (subtotalElement) subtotalElement.textContent = formatCurrency(subtotal);
    // Giả định Phí vận chuyển là 0đ (Miễn phí), nên Total = Subtotal
    if (totalElement) totalElement.textContent = formatCurrency(subtotal);
}

/**
 * Hiển thị giỏ hàng lên giao diện
 */
function renderCart() {
    const cart = getCart();
    const listContainer = document.getElementById("cart-items-list");
    
    if (!listContainer) return;

    if (cart.length === 0) {
        listContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty! Please go back to home page to shop.</p>';
        updateSummary([]);
        updateCartCount();
        return;
    }

    // Map cart items to HTML strings and join them
    listContainer.innerHTML = cart.map(createCartItemHTML).join('');
    
    updateSummary(cart);
    updateCartCount();
    attachEventListeners(); // Attach event listeners after rendering
}

/**
 * Update product quantity (Logic has been fixed for sync)
 * @param {number} id - Product ID
 * @param {number} action - 1 (increase), -1 (decrease), 0 (update directly)
 * @param {number} newQuantity - New quantity (only used when action = 0)
 */
function updateQuantity(id, action, newQuantity = 0) {
    let cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        let currentQuantity = cart[itemIndex].quantity;

        if (action !== 0) {
            // Tăng/giảm: phải là số nguyên dương >= 1
            currentQuantity += action;
            if (currentQuantity < 1) currentQuantity = 1;

        } else {
            // Cập nhật trực tiếp: phải là số nguyên dương >= 1
            currentQuantity = Math.max(1, newQuantity || 1);
        }

        // Only update and re-render if quantity changes
        if (cart[itemIndex].quantity !== currentQuantity) {
            cart[itemIndex].quantity = currentQuantity;
            saveCart(cart);
            renderCart(); // Call renderCart to update all DOM and Summary
            return; 
        }
    }
}

/**
 * Remove product from cart
 * @param {number} id - Product ID
 */
function removeItem(id) {
    if (confirm("Are you sure you want to remove this product from your cart?")) {
        let cart = getCart();
        const newCart = cart.filter(item => item.id !== id);
        
        saveCart(newCart);
        renderCart(); // Re-render cart
    }
}

/**
 * Reattach click/change event listeners for buttons/inputs
 * This function must be called after each renderCart()
 */
function attachEventListeners() {
    // 1. Sự kiện tăng/giảm số lượng
    document.querySelectorAll('.increase-btn, .decrease-btn').forEach(button => {
        // Loại bỏ sự kiện cũ để tránh bị nhân đôi
        button.onclick = null; 
        
        button.onclick = (e) => {
            // Đảm bảo id là số nguyên
            const id = parseInt(e.currentTarget.dataset.id); 
            const action = e.currentTarget.classList.contains('increase-btn') ? 1 : -1;
            updateQuantity(id, action);
        };
    });

    // 2. Sự kiện nhập số lượng trực tiếp
    document.querySelectorAll('.quantity-input').forEach(input => {
        // Loại bỏ sự kiện cũ để tránh bị nhân đôi
        input.onchange = null;
        
        input.onchange = (e) => {
            const id = parseInt(e.target.dataset.id);
            // Math.max(1, ...) đảm bảo giá trị luôn >= 1
            const newQuantity = Math.max(1, parseInt(e.target.value) || 1); 
            
            e.target.value = newQuantity; // Cập nhật ngay giá trị hiển thị (phòng trường hợp người dùng nhập < 1)

            updateQuantity(id, 0, newQuantity);
        };
    });

    // 3. Event remove product
    document.querySelectorAll('.remove-item-btn').forEach(button => {
        // Loại bỏ sự kiện cũ để tránh bị nhân đôi
        button.onclick = null;
        
        button.onclick = (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            removeItem(id);
        };
    });

    // 4. Event PLACE ORDER NOW (Checkout) - Fixed to redirect page
    const checkoutBtn = document.querySelector(".checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.onclick = null; // Reset click
        checkoutBtn.onclick = () => {
            const cart = getCart();
            if (cart.length === 0) {
                alert("Your cart is empty! Please add products to place an order.");
                return;
            }
            
            // 👉 REDIRECT TO CHECKOUT PAGE
            // Giả định đường dẫn là "../Thanhtoan/checkout.html"
            window.location.href = "../Thanhtoan/checkout.html";
        };
    }
}


// ===================================
// RUN FUNCTION WHEN PAGE LOADS
// ===================================

document.addEventListener("DOMContentLoaded", () => {
    renderCart();
    // Call updateCartCount immediately when page loads to display quantity in header
    updateCartCount(); 
});