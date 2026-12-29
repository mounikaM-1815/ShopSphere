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

async function loadProducts() {

    try {
        const response = await fetch("http://127.0.0.1:8000/products");

        const products = await response.json();

        const container = document.getElementById("product-container");

        container.innerHTML = "";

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

    } catch (error) {
        console.error("Error loading products:", error);
    }
}

loadProducts();
