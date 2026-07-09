const productGrid = document.getElementById("productGrid");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let allProducts = [];
let cart = [];

async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    allProducts = data;
    renderProducts(allProducts);
}

function renderProducts(products) {
    productGrid.innerHTML = "";
    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="product-name">${p.name}</div>
            <div class="product-category">${p.category}</div>
            <div class="product-desc">${p.description}</div>
            <div class="product-price">₹${p.price}</div>
            <div class="product-actions">
                <button class="btn-primary" data-id="${p.id}">Add to Cart</button>
            </div>
        `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => addToCart(p.id));
        productGrid.appendChild(card);
    });
}

async function addToCart(productId) {
    const res = await fetch("/api/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ product_id: productId })
    });
    const data = await res.json();
    cart = data.cart;
    renderCart();
}

async function loadCart() {
    const res = await fetch("/api/cart");
    cart = await res.json();
    renderCart();
}

function renderCart() {
    cartItemsEl.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <span>${item.name}</span>
            <span>₹${item.price}</span>
        `;
        cartItemsEl.appendChild(row);
    });
    cartCountEl.textContent = cart.length;
    cartTotalEl.textContent = total;
}

async function clearCart() {
    await fetch("/api/cart", {
        method: "DELETE"
    });
    cart = [];
    renderCart();
}

function handleSearch() {
    const term = searchInput.value.toLowerCase();
    const filtered = allProducts.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
    renderProducts(filtered);
}

clearCartBtn.addEventListener("click", clearCart);
searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") handleSearch();
});

// initial load
fetchProducts();
loadCart();