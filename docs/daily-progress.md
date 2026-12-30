# ShopSphere – Daily Development Log

## Day 1: Project Initialization

### Completed Tasks
- Selected ShopSphere as my e-commerce project.
- Initialized a local Git repository.
- Created the backend, frontend, and docs folders.
- Created README.md and daily-progress.md.

### Project Objective
To develop a full-stack e-commerce application using Python, FastAPI, and MySQL while improving practical software development skills.

### What I Learned
- Basic Git repository initialization.
- Organizing a software project using folders.
- The importance of project documentation.

### Next Steps
- Verify Python and pip installation.
- Check MySQL Workbench connection.
- Begin backend environment setup.
# ShopSphere – Daily Development Log

## Day 2: Python Environment Setup and First FastAPI Application

### 1. Python Environment Setup
- Checked the Python installation on Windows.
- Identified the available Python versions.
- Found that the initial environment was using an experimental free-threading Python build.
- Switched to standard Python 3.13.2.
- Created a virtual environment using `venv`.
- Activated the virtual environment using PowerShell.

### 2. Backend Dependencies
Installed the following packages:
- FastAPI – Used to develop backend APIs.
- Uvicorn – Used to run the FastAPI application.

Created `requirements.txt` to record the installed Python dependencies.

### 3. First FastAPI Application
Created `backend/main.py` and implemented the first API.

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to ShopSphere!"}
```

### 4. API Testing
- Started the application using Uvicorn.
- Used the `--reload` option during development.
- Opened the local server in the browser.
- Successfully received the response:

```json
{
    "message": "Welcome to ShopSphere!"
}
```

- Received HTTP status code `200 OK`.

### 5. Git and GitHub
- Created `.gitignore` to exclude unnecessary files.
- Excluded the virtual environment from Git tracking.
- Added the backend source code and dependency file.
- Committed and pushed the backend setup to GitHub.

### 6. What I Learned
- Creating and activating a Python virtual environment.
- Installing Python packages using pip.
- Understanding FastAPI application initialization.
- Creating a GET endpoint.
- Running an API using Uvicorn.
- Testing an API through a browser.
- Understanding HTTP 200 OK.

### Next Steps
- Learn HTTP methods: GET, POST, PUT and DELETE.
- Create product-related API endpoints.
- Understand how backend APIs handle product information.
## Day 3: Creating the Product API

### Completed Tasks
- Configured a standard Python virtual environment.
- Installed FastAPI and Uvicorn.
- Created a sample product list using Python dictionaries.
- Implemented a GET endpoint at `/products`.
- Tested the API using the browser.

### What I Learned
- Difference between GET, POST, PUT, and DELETE.
- How FastAPI handles HTTP requests.
- How API endpoints return JSON data.
- How to run a FastAPI application using Uvicorn.

### Next Steps
- Create an API to retrieve a product by ID.
- Learn how POST requests work.
## Day 4: Product Details API

### Completed Tasks
- Created a GET endpoint to retrieve an individual product.
- Implemented a dynamic URL path parameter called `product_id`.
- Used a Python for loop to search for products.
- Added HTTP 404 error handling for unavailable products.

### What I Learned
- How path parameters work in FastAPI.
- How to retrieve a product using its ID.
- How HTTPException handles errors.
- Difference between retrieving all products and retrieving one product.

### Next Steps
- Understand POST requests.
- Implement an API to add new products.
## Day 5: Implemented POST Product API

### Concepts Learned
- Understood the POST HTTP method.
- Learned how FastAPI receives JSON request data.
- Understood Pydantic BaseModel and data validation.
- Learned how to convert a Pydantic model into a dictionary using `model_dump()`.

### Implementation
- Created a POST endpoint at `/products`.
- Implemented functionality to add new products.
- Added duplicate product ID validation.
- Used HTTPException to handle duplicate product IDs.

### Testing
- Opened FastAPI Swagger UI.
- Tested the POST endpoint by adding a new product.
- Verified duplicate product ID validation.
- Checked API responses.

### Learning Outcome
Learned how to create a POST API in FastAPI and validate incoming product information before adding it to the product list.

### Next Steps
Implement the PUT API to update existing product details.
git status

## Day 6: Implemented PUT Product API

### Concepts Learned
- Understood the PUT HTTP method.
- Learned how to update existing product information.
- Practiced using URL path parameters.
- Learned how to use Pydantic models for update requests.

### Implementation
- Created a ProductUpdate model.
- Implemented PUT `/products/{product_id}` endpoint.
- Added functionality to update product names and prices.
- Added 404 error handling for products that do not exist.

### Testing
- Successfully tested the PUT API using Swagger UI.
- Verified that existing product details were updated.
- Tested the API with a nonexistent product ID.

### Learning Outcome
Learned how to update existing product information using FastAPI.

### Next Steps
Implement DELETE API to remove products.
## Day 7: Implemented DELETE Product API

### Concepts Learned
- Understood the DELETE HTTP method.
- Learned how to remove existing products.
- Practiced using URL path parameters.
- Learned 404 error handling.

### Implementation
- Created DELETE `/products/{product_id}` endpoint.
- Implemented product deletion functionality.
- Added error handling for nonexistent product IDs.

### Testing
- Successfully tested the DELETE API using Swagger UI.
- Verified successful product deletion.

### Learning Outcome
Learned how to delete existing product information using FastAPI.

### Next Steps
Connect FastAPI with MySQL database.
## Day 8: Connected FastAPI with MySQL

### Concepts Learned
- Understood how Python connects to MySQL.
- Learned about database connections and cursors.
- Practiced executing SQL queries using Python.
- Understood environment variables and `.env` files.

### Implementation
- Installed MySQL Server and MySQL Workbench.
- Created the `shopshere` database and `products` table.
- Installed `mysql-connector-python` and `python-dotenv`.
- Created `database.py` for database connectivity.
- Connected FastAPI GET `/products` endpoint to MySQL.

### Testing
- Successfully tested the Python-MySQL connection.
- Retrieved products through FastAPI Swagger UI.
- Verified that newly inserted MySQL records appeared in the API response.

### Learning Outcome
Learned how to connect a FastAPI application with a MySQL database and retrieve live product data.

### Next Steps
Implement POST, PUT and DELETE APIs using MySQL.
## Day 9: Implemented POST Product API Using MySQL

### Concepts Learned
- Understood SQL INSERT queries.
- Learned how to insert records using Python MySQL Connector.
- Practiced parameterized SQL queries.
- Understood database transactions and `commit()`.
- Learned duplicate product ID validation.

### Implementation
- Connected the POST `/products` endpoint to MySQL.
- Implemented product insertion into the products table.
- Added duplicate product ID checking.
- Used `fetchone()` to check existing records.
- Used `connection.commit()` to save database changes.

### Testing
- Successfully inserted a new product through Swagger UI.
- Verified the inserted product in MySQL Workbench.
- Tested duplicate product ID validation.
- Confirmed that duplicate products are not inserted.

### Learning Outcome
Learned how to insert product information into a MySQL database through FastAPI.

### Next Steps
Implement PUT Product API using MySQL.
## Day 10: Implemented PUT Product API Using MySQL

### Concepts Learned
- Understood SQL UPDATE queries.
- Learned how to modify existing database records.
- Practiced parameterized SQL queries.
- Understood the importance of connection.commit().
- Learned how to handle nonexistent product IDs.

### Implementation
- Connected PUT `/products/{product_id}` to MySQL.
- Implemented product existence checking.
- Updated product names and prices using SQL UPDATE.
- Added HTTP 404 error handling.

### Testing
- Successfully updated product details through Swagger UI.
- Verified updated records in MySQL Workbench.
- Tested nonexistent product IDs.
- Confirmed that changes were saved in MySQL.

### Learning Outcome
Learned how to update existing product records in MySQL through FastAPI.

### Next Steps
Implement DELETE Product API using MySQL.
## Day 11: Implemented DELETE Product API Using MySQL

### Concepts Learned
- Understood SQL DELETE queries.
- Learned how to delete database records.
- Practiced checking whether a product exists before deletion.
- Understood database transactions and commit().
- Learned HTTP 404 error handling.

### Implementation
- Connected DELETE `/products/{product_id}` to MySQL.
- Implemented product existence checking.
- Added product deletion using SQL DELETE.
- Returned the deleted product details.
- Added error handling for nonexistent product IDs.

### Testing
- Successfully deleted a temporary product through Swagger UI.
- Verified the deletion in MySQL Workbench.
- Tested nonexistent product IDs.
- Confirmed that existing products remained unchanged.

### Learning Outcome
Learned how to delete product records from MySQL through FastAPI.

### Next Steps
Start implementing shopping cart functionality.
### Day 12 – Shopping Cart APIs

- Created the `cart_items` table in MySQL.
- Implemented POST API to add products to the cart.
- Implemented GET API to view cart items using SQL JOIN.
- Calculated cart item subtotals.
- Implemented PUT API to update cart quantities.
- Implemented DELETE API to remove cart items.
- Tested cart APIs using FastAPI Swagger UI.

**Status:** Completed
### Day 13 – ShopSphere Frontend Development

- Created the homepage using HTML.
- Connected CSS to HTML.
- Designed the ShopSphere navigation bar.
- Created the hero section.
- Added product cards for Laptop, Mobile and Headphones.
- Added product images.
- Styled the website using a dark navy and purple theme.
- Implemented responsive design using CSS media queries.
- Tested the website in desktop and mobile views.

**Status:** Completed
### Day 14 – Frontend and Backend Integration

- Connected JavaScript with the ShopSphere frontend.
- Implemented the Add to Cart functionality.
- Used JavaScript Fetch API to send POST requests to FastAPI.
- Configured CORS middleware.
- Connected frontend buttons with the backend cart API.
- Tested adding products to the cart.
- Verified cart data using Swagger UI and MySQL.

**Status:** Completed
### Day 15 – Dynamic Product Display

- Updated the ShopSphere homepage to support dynamic product display.
- Removed hardcoded product cards from HTML.
- Used JavaScript Fetch API to connect with the FastAPI GET `/products` endpoint.
- Retrieved product information from the MySQL database through FastAPI.
- Used JavaScript `forEach()` to generate product cards automatically.
- Displayed product names and prices dynamically.
- Connected dynamically generated Add to Cart buttons with product IDs.
- Tested the website and verified that products were loading successfully.

**Status:** Completed
### Day 16 – Product Search, Sorting and Filtering

**Completed Tasks:**

- Added a search bar to search products by name.
- Implemented dynamic product searching using JavaScript.
- Added a Clear Search button.
- Implemented product sorting by price (Low to High and High to Low).
- Added minimum and maximum price inputs.
- Implemented price range filtering.
- Added validation to prevent minimum price from exceeding maximum price.
- Implemented dynamic product count to display the number of matching products.
- Combined search, sorting and price filtering using a common filtering function.
- Ensured multiple filters work together correctly.
- Tested all features successfully.

**Technologies Used:**
- HTML
- JavaScript
- FastAPI
- MySQL

**Status:** Completed 
### Day 17 – Shopping Cart Integration

**Completed Tasks:**
- Created a Shopping Cart section in the frontend.
- Connected the frontend cart with the FastAPI backend.
- Retrieved cart items from the MySQL database and displayed them dynamically.
- Displayed product name, price, quantity, and subtotal.
- Implemented dynamic cart total calculation.
- Added buttons to increase and decrease product quantities.
- Connected quantity updates to the backend PUT API.
- Implemented product removal using the DELETE API.
- Added a confirmation message before removing cart items.
- Automatically refreshed cart details after adding, updating, or removing products.
- Tested all cart functionalities successfully.

**Technologies Used:** HTML, CSS, JavaScript, Python, FastAPI, MySQL.

**Status:** Completed
### Day 18 – Checkout and Order Management

**Completed Tasks:**
- Created `orders` and `order_items` tables in MySQL.
- Implemented the checkout API using FastAPI.
- Added automatic order total calculation.
- Saved order details and purchased products in MySQL.
- Cleared the shopping cart after successful checkout.
- Implemented the GET `/orders` API to retrieve order history.
- Connected the checkout functionality with the frontend.
- Added a Proceed to Checkout button.
- Created the My Orders section in the frontend.
- Displayed order ID, product name, quantity, price, subtotal, total amount, and order date.
- Added styling to the order history section.
- Tested checkout and order history functionalities successfully.

**Technologies Used:** HTML, CSS, JavaScript, Python, FastAPI, MySQL.

**Status:** Completed
### Day 19 – Order Tracking and Status Management

**Completed Tasks:**
- Added an order status column to the MySQL orders table.
- Created an API to update order statuses.
- Implemented order status validation.
- Updated the GET `/orders` API to retrieve order statuses.
- Connected order status information with the frontend.
- Displayed the current order status in My Orders.
- Created a visual order tracking timeline.
- Added tracking styles using CSS.
- Implemented automatic order history refresh every 10 seconds.
- Tested order status updates and automatic tracking successfully.

**Technologies Used:** HTML, CSS, JavaScript, Python, FastAPI, MySQL.

**Status:** Completed