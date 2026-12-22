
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


@app.get("/")
def home():
    return {"message": "Welcome to ShopSphere"}


@app.get("/products")
def get_products():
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
    for existing_product in products:
        if existing_product["id"] == product.id:
            raise HTTPException(
                status_code=400,
                detail="Product ID already exists"
            )

    products.append(product.model_dump())

    return {
        "message": "Product added successfully",
        "product": product
    }
