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