from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.utils.db import connect_to_mongo, close_mongo_connection

app = FastAPI(title="AI Career Assistant API", version="1.0.0")

# CORS Configuration
origins = [
    "http://localhost:5173",  # Vite default
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Event Handlers
app.add_event_handler("startup", connect_to_mongo)
app.add_event_handler("shutdown", close_mongo_connection)

from app.routes import auth, resume, interview
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(resume.router, prefix="/api/resume", tags=["Resume Analysis"])
app.include_router(interview.router, prefix="/api/interview", tags=["Interview Practice"])

@app.get("/")
async def root():
    return {"message": "Welcome to AI Career Assistant API"}
