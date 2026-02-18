# AI Career Assistant - Implementation Plan

## Goal Description
Build a production-ready "AI Career Assistant" web application. The system will help users optimize their resumes for ATS (Applicant Tracking Systems) and practice for interviews using AI-driven feedback.

## User Review Required
> [!IMPORTANT]
> - **LLM Provider**: We will default to OpenAI for LLM features. Please ensure `OPENAI_API_KEY` is available or configure an alternative.
> - **Database**: Requires a running MongoDB instance. Default URI: `mongodb://localhost:27017`.
> - **Embeddings**: We will use `sentence-transformers` (local) or OpenAI embeddings. Local is preferred for cost-saving unless specified otherwise.

## Proposed Architecture

### Tech Stack
- **Frontend**: React (Vite), TailwindCSS, Framer Motion (for animations), Axios, React Router.
- **Backend**: FastAPI (Python), Uvicorn.
- **Database**: MongoDB (Motor async driver).
- **AI/ML**: 
    - `sentence-transformers` for local embeddings (or OpenAI).
    - `openai` for LLM (Text generation, Chat).
    - `pypdf`, `python-docx` for file parsing.

### Structure
```
/
├── backend/
│   ├── app/
│   │   ├── controllers/      # Route handlers
│   │   ├── models/           # Pydantic models & DB schemas
│   │   ├── services/         # Business logic (Resume, Auth, AI)
│   │   ├── utils/            # Helpers (DB, Security)
│   │   └── main.py           # Entry point
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page views
│   │   ├── services/         # API calls
│   │   ├── context/          # State management (Auth)
│   │   └── App.jsx
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## detailed Implementation Steps

### Phase 1: Backend Core & Auth
1.  **Setup**: Initialize FastAPI, CORS, Database connection.
2.  **Auth**: Implement User model, Bcrypt hashing, JWT token generation, Login/Signup routes.

### Phase 2: Resume Engine
1.  **File Parsing**: Implement `ResumeService` to extract text from PDF/DOCX.
2.  **Embeddings**: Integrate `sentence-transformers` to generate vectors for Resumes and Job Descriptions.
3.  **Similarity**: Implement Cosine Similarity logic for ATS Score.
4.  **LLM Integration**: Prompt engineering for "Skills Gap Analysis" and "Suggestions".

### Phase 3: Interview Engine
1.  **Question Generator**: Prompt LLM to generate technical/behavioral questions based on Role/Level.
2.  **Evaluator**: Analyze user answers against expected criteria (Technical, Clarity, Structure).

### Phase 4: Frontend Development
1.  **Setup**: Vite + Tailwind.
2.  **Common Components**: Layout, Navbar (responsive), Cards, Inputs, Buttons.
3.  **Pages Implementation**:
    - **Landing**: Marketing page.
    - **Auth**: Forms with validation.
    - **Dashboard**: Stats visualization.
    - **Resume Analyzer**: Upload -> Loading -> Results view.
    - **Interview**: Interactive chat-like interface.

### Phase 5: Polish & Deployment
1.  **UI Polish**: Dark mode, transitions/animations.
2.  **Docker**: `Dockerfile` and `docker-compose.yml` for easy spin-up.

## Verification Plan
### Automated Tests
- Backend: `pytest` for API endpoints (Auth, Upload flow).
- Frontend: Manual verification of flows.

### Manual Verification
- Register a new user.
- Login and access protected routes.
- Upload a sample PDF resume and a job description.
- Verify ATS score calculation and "Missing Skills" output.
- Start an interview session and get feedback on an answer.
