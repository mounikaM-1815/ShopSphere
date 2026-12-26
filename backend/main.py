from database import get_db_connection
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

products = [
    {"id": 1, "name": "Laptop", "price": 50000},
    {"id": 2, "name": "Mobile", "price": 20000},
    {"id": 3, "name": "Headphones", "price": 2000}
]

# Define the structure of a product
class Product(BaseModel):
    id: int
    name: str
    price: float
class ProductUpdate(BaseModel):
    name: str
    price: float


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
    for product in products:
        if product["id"] == product_id:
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

    for product in products:
        if product["id"] == product_id:

            product["name"] = updated_product.name
            product["price"] = updated_product.price

            return {
                "message": "Product updated successfully",
                "product": product
            }

    raise HTTPException(
        status_code=404,
        detail="Product not found"
    )
# Delete an existing product
@app.delete("/products/{product_id}")
def delete_product(product_id: int):

    for product in products:
        if product["id"] == product_id:

            products.remove(product)

            return {
                "message": "Product deleted successfully",
                "product": product
            }

    raise HTTPException(
        status_code=404,
        detail="Product not found"
    )