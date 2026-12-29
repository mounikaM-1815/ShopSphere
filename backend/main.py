from database import get_db_connection
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
products = [
    {"id": 1, "name": "Laptop", "price": 50000},
    {"id": 2, "name": "Mobile", "price": 20000},
    {"id": 3, "name": "Headphones", "price": 2000}
]
class Product(BaseModel):
    id: int
    name: str
    price: float
class ProductUpdate(BaseModel):
    name: str
    price: float
class CartItem(BaseModel):
    product_id: int
    quantity: int

class CartUpdate(BaseModel):
    quantity: int

@app.get("/")
def home():
    return {"message": "Welcome to ShopSphere"}
@app.get("/products")
def get_products():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM products")

    products = cursor.fetchall()

    cursor.close()
    connection.close()

    return products

@app.get("/products/{product_id}")
def get_product(product_id: int):
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM products WHERE id = %s", (product_id,))

    product = cursor.fetchone()

    cursor.close()
    connection.close()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product

    raise HTTPException(
        status_code=404,
        detail="Product not found"
    )


# Add a new product
@app.post("/products")
def add_product(product: Product):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        # Check whether product ID already exists
        cursor.execute(
            "SELECT * FROM products WHERE id = %s",
            (product.id,)
        )

        existing_product = cursor.fetchone()

        if existing_product:
            raise HTTPException(
                status_code=400,
                detail="Product ID already exists"
            )

        # Insert new product
        cursor.execute(
            "INSERT INTO products (id, name, price) VALUES (%s, %s, %s)",
            (product.id, product.name, product.price)
        )

        connection.commit()

        return {
            "message": "Product added successfully",
            "product": product
        }

    finally:
        cursor.close()
        connection.close()
# Update an existing product
@app.put("/products/{product_id}")
def update_product(product_id: int, updated_product: ProductUpdate):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        # Check whether product exists
        cursor.execute(
            "SELECT * FROM products WHERE id = %s",
            (product_id,)
        )

        existing_product = cursor.fetchone()

        if not existing_product:
            raise HTTPException(
                status_code=404,
                detail="Product not found"
            )

        # Update product details
        cursor.execute(
            "UPDATE products SET name = %s, price = %s WHERE id = %s",
            (updated_product.name, updated_product.price, product_id)
        )

        connection.commit()

        return {
            "message": "Product updated successfully",
            "product": {
                "id": product_id,
                "name": updated_product.name,
                "price": updated_product.price
            }
        }

    finally:
        cursor.close()
        connection.close()
# Delete an existing product
@app.delete("/products/{product_id}")
def delete_product(product_id: int):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        # Check whether product exists
        cursor.execute(
            "SELECT * FROM products WHERE id = %s",
            (product_id,)
        )

        existing_product = cursor.fetchone()

        if not existing_product:
            raise HTTPException(
                status_code=404,
                detail="Product not found"
            )

        # Delete product
        cursor.execute(
            "DELETE FROM products WHERE id = %s",
            (product_id,)
        )

        connection.commit()

        return {
            "message": "Product deleted successfully",
            "product": existing_product
        }

    finally:
        cursor.close()
        connection.close()
@app.post("/cart")
def add_to_cart(item: CartItem):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        # Check whether product exists
        cursor.execute(
            "SELECT * FROM products WHERE id = %s",
            (item.product_id,)
        )

        product = cursor.fetchone()

        if not product:
            raise HTTPException(
                status_code=404,
                detail="Product not found"
            )

        # Add product to cart
        cursor.execute(
            "INSERT INTO cart_items (product_id, quantity) VALUES (%s, %s)",
            (item.product_id, item.quantity)
        )

        connection.commit()

        return {
            "message": "Product added to cart successfully",
            "cart_item": {
                "product_id": item.product_id,
                "quantity": item.quantity
            }
        }

    finally:
        cursor.close()
        connection.close()

@app.get("/cart")
def view_cart():

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("""
            SELECT
                cart_items.id,
                products.id AS product_id,
                products.name,
                products.price,
                cart_items.quantity,
                (products.price * cart_items.quantity) AS subtotal
            FROM cart_items
            JOIN products
            ON cart_items.product_id = products.id
        """)

        cart_items = cursor.fetchall()

        return cart_items

    finally:
        cursor.close()
        connection.close()

@app.put("/cart/{cart_id}")
def update_cart(cart_id: int, item: CartUpdate):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM cart_items WHERE id = %s",
            (cart_id,)
        )

        existing_item = cursor.fetchone()

        if not existing_item:
            raise HTTPException(
                status_code=404,
                detail="Cart item not found"
            )

        cursor.execute(
            "UPDATE cart_items SET quantity = %s WHERE id = %s",
            (item.quantity, cart_id)
        )

        connection.commit()

        return {
            "message": "Cart quantity updated successfully",
            "cart_id": cart_id,
            "quantity": item.quantity
        }

    finally:
        cursor.close()
        connection.close()

@app.delete("/cart/{cart_id}")
def remove_from_cart(cart_id: int):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM cart_items WHERE id = %s",
            (cart_id,)
        )

        existing_item = cursor.fetchone()

        if not existing_item:
            raise HTTPException(
                status_code=404,
                detail="Cart item not found"
            )

        cursor.execute(
            "DELETE FROM cart_items WHERE id = %s",
            (cart_id,)
        )

        connection.commit()

        return {
            "message": "Product removed from cart successfully",
            "cart_item": existing_item
        }

    finally:
        cursor.close()
        connection.close()
