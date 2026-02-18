from pydantic import BaseModel, ConfigDict
from datetime import datetime

class InterviewPracticeBase(BaseModel):
    user_id: str
    role: str
    question: str
    user_answer: str
    feedback: str
    score: float

class InterviewPracticeCreate(InterviewPracticeBase):
    pass

class InterviewPractice(InterviewPracticeBase):
    id: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
