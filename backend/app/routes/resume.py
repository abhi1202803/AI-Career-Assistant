from typing import List
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from app.models.resume import ResumeAnalysis
from app.models.user import User
from app.services.resume_service import analyze_resume, get_user_analyses
from app.routes.auth import get_current_user

router = APIRouter()

@router.post("/analyze", response_model=ResumeAnalysis)
async def analyze_resume_endpoint(
    file: UploadFile = File(...),
    job_description: str = Form(...),
    current_user: User = Depends(get_current_user)
):
    # Validate file type
    if file.content_type not in ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword"]:
        raise HTTPException(400, detail="Invalid file type. Only PDF and DOCX are supported.")
        
    return await analyze_resume(current_user["id"], file, job_description)

@router.get("/history", response_model=List[ResumeAnalysis])
async def get_history(current_user: User = Depends(get_current_user)):
    return await get_user_analyses(current_user["id"])
