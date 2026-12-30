
async function addToCart(productId) {
    try {
        const response = await fetch("http://127.0.0.1:8000/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                product_id: productId,
                quantity: 1
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Product added to cart successfully!");
            loadCart();
        } else {
            alert(data.detail);
        }

    } catch (error) {
        alert("Unable to connect to the server.");
        console.error(error);
    }
}

let allProducts = [];

function displayProducts(products) {
    const container = document.getElementById("product-container");

    const count = products.length;

    document.getElementById("product-count").textContent =
        `Showing ${count} ${count === 1 ? "product" : "products"}`;

    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p>No products found!</p>";
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        container.appendChild(productCard);
    });
}

async function loadProducts() {
    try {
        const response = await fetch("http://127.0.0.1:8000/products");

        allProducts = await response.json();

        applyFilters();

    } catch (error) {
        console.error("Error loading products:", error);
    }
}

function applyFilters() {
    const searchText =
        document.getElementById("search-input").value.toLowerCase();

    const minPrice =
        Number(document.getElementById("min-price").value) || 0;

    const maxInput =
        document.getElementById("max-price").value;

    const maxPrice =
        maxInput === "" ? Infinity : Number(maxInput);

    const sortValue =
        document.getElementById("sort-products").value;

    let filteredProducts = allProducts.filter(product => {
        return product.name.toLowerCase().includes(searchText) &&
               product.price >= minPrice &&
               product.price <= maxPrice;
    });

    if (sortValue === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}

document.getElementById("search-input").addEventListener("input", applyFilters);

function sortProducts() {
    applyFilters();
}

function filterByPrice() {
    const minPrice =
        Number(document.getElementById("min-price").value) || 0;

    const maxInput =
        document.getElementById("max-price").value;

    if (maxInput !== "" && minPrice > Number(maxInput)) {
        alert("Minimum price cannot be greater than maximum price.");
        return;
    }

    applyFilters();
}

function clearSearch() {
    document.getElementById("search-input").value = "";
    applyFilters();
}

async function loadCart() {
    try {
        const response = await fetch("http://127.0.0.1:8000/cart");

        const cartItems = await response.json();

        displayCart(cartItems);

    } catch (error) {
        console.error("Error loading cart:", error);
    }
}

function displayCart(cartItems) {
    const container = document.getElementById("cart-container");
    const totalContainer = document.getElementById("cart-total");

    container.innerHTML = "";

    if (cartItems.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        totalContainer.innerHTML = "<h3>Total: ₹0</h3>";
        return;
    }

    let total = 0;

    cartItems.forEach(item => {
        total += Number(item.subtotal);

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>

            <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                -
            </button>

            <span>${item.quantity}</span>

            <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                +
            </button>

            <p>Subtotal: ₹${item.subtotal}</p>

            <button onclick="removeCartItem(${item.id})">
                Remove
            </button>
        `;

        container.appendChild(cartItem);
    });

    totalContainer.innerHTML = `<h3>Total: ₹${total}</h3>`;
}

async function updateCartQuantity(cartId, newQuantity) {
    if (newQuantity < 1) {
        alert("Quantity cannot be less than 1.");
        return;
    }

    try {
        const response = await fetch(`http://127.0.0.1:8000/cart/${cartId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quantity: newQuantity
            })
        });

        const data = await response.json();

        if (response.ok) {
            loadCart();
        } else {
            alert(data.detail);
        }

    } catch (error) {
        alert("Unable to update cart quantity.");
        console.error(error);
    }
}

async function removeCartItem(cartId) {
    const confirmDelete = confirm(
        "Are you sure you want to remove this product?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`http://127.0.0.1:8000/cart/${cartId}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (response.ok) {
            alert("Product removed from cart!");
            loadCart();
        } else {
            alert(data.detail);
        }

    } catch (error) {
        alert("Unable to remove product.");
        console.error(error);
    }
}


async function checkout() {
    const confirmOrder = confirm("Are you sure you want to place this order?");

    if (!confirmOrder) {
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:8000/checkout", {
            method: "POST"
        });

        const data = await response.json();

        if (response.ok) {
            alert(
                `Order placed successfully!\nOrder ID: ${data.order_id}\nTotal: ₹${data.total_amount}`
            );

            loadCart();
        } else {
            alert(data.detail);
        }
    } catch (error) {
        alert("Unable to place your order.");
        console.error(error);
    }
}

async function loadOrders() {
    try {
        const response = await fetch("http://127.0.0.1:8000/orders");
        const orders = await response.json();

        displayOrders(orders);
    } catch (error) {
        console.error("Error loading orders:", error);
    }
}



function displayOrders(orders) {
    const container = document.getElementById("orders-container");

    container.innerHTML = "";

    if (orders.length === 0) {
        container.innerHTML = "<p>No orders found.</p>";
        return;
    }

    orders.forEach(order => {
        const statuses = [
            "Placed",
            "Processing",
            "Shipped",
            "Delivered"
        ];

        const currentIndex = statuses.indexOf(order.status);

        const timeline = statuses.map((status, index) => {
            const completed = index <= currentIndex;

            return `
                <div class="tracking-step ${completed ? "completed" : ""}">
                    <span class="tracking-dot"></span>
                    <span>${status}</span>
                </div>
            `;
        }).join("");

        const orderItem = document.createElement("div");
        orderItem.className = "order-item";

        orderItem.innerHTML = `
            <h3>Order ID: ${order.order_id}</h3>
            <p>Product: ${order.name}</p>
            <p>Quantity: ${order.quantity}</p>
            <p>Price: ₹${order.price}</p>
            <p>Subtotal: ₹${order.subtotal}</p>
            <p>Total Amount: ₹${order.total_amount}</p>
            <p>Order Date: ${order.order_date}</p>
            <p><strong>Current Status: ${order.status}</strong></p>

            <div class="tracking-timeline">
                ${timeline}
            </div>
        `;

        container.appendChild(orderItem);
    });
}
loadProducts();
loadCart();
loadOrders();

setInterval(() => {
    loadOrders();
}, 10000);
