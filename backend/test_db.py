from database import get_db_connection

try:
    connection = get_db_connection()

    if connection.is_connected():
        print("Successfully connected to MySQL!")
        print("Database: shopshere")

    connection.close()

except Exception as e:
    print("Database connection failed:", e)