from typing import List
from fastapi import APIRouter, Depends, HTTPException, Body
from app.models.interview import InterviewPractice
from app.models.user import User
from app.services.interview_service import generate_questions, evaluate_answer, get_user_interviews
from app.routes.auth import get_current_user
from pydantic import BaseModel

router = APIRouter()

class QuestionRequest(BaseModel):
    role: str
    level: str = "Junior"

class EvaluationRequest(BaseModel):
    role: str
    question: str
    answer: str

@router.post("/questions", response_model=List[str])
async def get_questions_endpoint(
    request: QuestionRequest,
    current_user: User = Depends(get_current_user)
):
    return await generate_questions(request.role, request.level)

@router.post("/evaluate", response_model=InterviewPractice)
async def evaluate_answer_endpoint(
    request: EvaluationRequest,
    current_user: User = Depends(get_current_user)
):
    return await evaluate_answer(current_user["id"], request.role, request.question, request.answer)

@router.get("/history", response_model=List[InterviewPractice])
async def get_history(current_user: User = Depends(get_current_user)):
    return await get_user_interviews(current_user["id"])
