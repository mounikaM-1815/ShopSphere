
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
        } else {
            alert(data.detail);
        }

    } catch (error) {
        alert("Unable to connect to the server.");
        console.error(error);
    }
}


// Store all products fetched from the database
let allProducts = [];


// Display products on the webpage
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


// Fetch products from FastAPI
async function loadProducts() {

    try {
        const response = await fetch("http://127.0.0.1:8000/products");

        allProducts = await response.json();

        applyFilters();

    } catch (error) {
        console.error("Error loading products:", error);
    }
}


// Apply search, price filter and sorting together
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


    // Filter products based on name and price
    let filteredProducts = allProducts.filter(product => {

        return product.name.toLowerCase().includes(searchText) &&
               product.price >= minPrice &&
               product.price <= maxPrice;

    });


    // Sort products by price
    if (sortValue === "low-high") {

        filteredProducts.sort((a, b) => a.price - b.price);

    } else if (sortValue === "high-low") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }


    // Display final filtered products
    displayProducts(filteredProducts);

}


// Search products while typing
document.getElementById("search-input").addEventListener("input", applyFilters);


// Sort products
function sortProducts() {
    applyFilters();
}


// Filter products by price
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


// Clear search
function clearSearch() {

    document.getElementById("search-input").value = "";

    applyFilters();

}


// Load products when the page opens
loadProducts();
