import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

# Load env vars
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")

async def test_connection():
    print(f"Attempting to connect to: {MONGO_URI}")
    try:
        client = AsyncIOMotorClient(MONGO_URI, serverSelectionTimeoutMS=2000)
        # Force a connection verification
        await client.admin.command('ping')
        print("SUCCESS: Successfully connected to MongoDB!")
        print(f"Server info: {await client.server_info()}")
    except Exception as e:
        print(f"ERROR: Could not connect to MongoDB. Reason: {e}")
    finally:
        if 'client' in locals():
            client.close()

if __name__ == "__main__":
    asyncio.run(test_connection())
