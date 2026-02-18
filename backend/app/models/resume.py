from pydantic import BaseModel, ConfigDict
from typing import List, Optional
from datetime import datetime

class ResumeAnalysisBase(BaseModel):
    user_id: str
    filename: str
    job_description: str
    ats_score: float
    matched_skills: List[str]
    missing_skills: List[str]
    suggestions: List[str]

class ResumeAnalysisCreate(ResumeAnalysisBase):
    resume_text: str

class ResumeAnalysis(ResumeAnalysisBase):
    id: str
    created_at: datetime
    
    # Pydantic V2 config
    model_config = ConfigDict(from_attributes=True)
