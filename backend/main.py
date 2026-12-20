
from fastapi import FastAPI

app = FastAPI()

products = [
    {"id": 1, "name": "Laptop", "price": 50000},
    {"id": 2, "name": "Mobile", "price": 20000},
    {"id": 3, "name": "Headphones", "price": 2000}
]

@app.get("/")
def home():
    return {"message": "Welcome to ShopSphere"}

@app.get("/products")
def get_products():
    return products
