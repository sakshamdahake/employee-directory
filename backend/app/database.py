from pymongo import MongoClient
import os

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")

client = MongoClient(MONGO_URL)
db = client["employee_directory"]

employee_collection = db["employees"]

employee_collection.create_index("email", unique=True)
employee_collection.create_index("name")
employee_collection.create_index("department")
