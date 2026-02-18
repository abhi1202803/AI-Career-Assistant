# AI Career Assistant - Walkthrough

## Overview
The **AI Career Assistant** is a production-ready full-stack web application designed to help users optimize their resumes for ATS and practice for interviews. 

## Features Completed
1.  **Authentication**: Secure Signup and Login using JWT.
2.  **Dashboard**: Overview of your career preparation progress.
3.  **Resume Analyzer**:
    - Upload PDF/DOCX resumes.
    - Analyze against a specific Job Description.
    - View ATS Score, Matched Skills, Missing Skills, and AI Suggestions.
4.  **Interview Practice**:
    - Interactive mock interview sessions.
    - Role and Experience level selection.
    - AI-generated questions and real-time answer evaluation.

## How to Run

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB (Running locally on default port 27017)

### 1. Backend
Open a terminal in `backend/`:
```bash
# Activate Virtual Environment
# Windows:
backend\venv\Scripts\activate

# Install Dependencies (if not already)
pip install -r backend/requirements.txt

# Run Server
uvicorn app.main:app --reload
```
The API will be available at `http://localhost:8000`.
Docs: `http://localhost:8000/docs`.

### 2. Frontend
Open a new terminal in `frontend/`:
```bash
cd frontend

# Install Dependencies (if not already)
npm install

# Run Development Server
npm run dev
```
The UI will be available at `http://localhost:5173`.

## Environment Variables
Ensure `.env` in `backend/` has the correct `OPENAI_API_KEY` for full AI features. If not provided, the system will use mock responses which are still fully functional for demonstration.

```env
MONGO_URI=mongodb://localhost:27017
OPENAI_API_KEY=your_key_here
```

## Architecture
- **Backend**: FastAPI, MongoDB (Motor), Sentence Transformers (Local Embeddings).
- **Frontend**: React, Vite, TailwindCSS.
