
import os

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from pymongo import MongoClient
from pymongo.errors import PyMongoError
from pathlib import Path
from dotenv import load_dotenv

# Load .env from the same folder as main.py
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env", override=True)

app = FastAPI(title="AXIS AI Authentication API")

# Read MongoDB connection string
MONGO_URI = os.getenv("MONGO_URI")

# Create MongoDB client
client = None
database = None

if MONGO_URI:
    client = MongoClient(
        MONGO_URI,
        serverSelectionTimeoutMS=5000
    )
    database = client["axis_ai"]


# Registration data model
class SignupRequest(BaseModel):
    fullname: str = Field(min_length=2, max_length=100)
    email: str
    password: str = Field(min_length=8)


# Welcome route
@app.get("/")
def home():
    return {
        "message": "AXIS AI Authentication Backend is running!"
    }


# Test route
@app.get("/test")
def test():
    return {
        "message": "Backend connection successful!"
    }


# Check MongoDB connection
@app.get("/db-status")
def database_status():

    if client is None:
        raise HTTPException(
            status_code=500,
            detail="MongoDB connection string is missing."
        )

    try:
        client.admin.command("ping")

        return {
            "status": "success",
            "message": "MongoDB connected successfully!",
            "database": "axis_ai"
        }

    except PyMongoError:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to MongoDB."
        )


# Temporary registration test endpoint
@app.post("/signup")
def signup(user: SignupRequest):

    return {
        "message": "Registration details received successfully!",
        "fullname": user.fullname,
        "email": user.email
    }

