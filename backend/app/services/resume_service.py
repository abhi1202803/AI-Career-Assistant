from datetime import datetime
from fastapi import UploadFile, HTTPException
from app.utils.db import get_database
from app.models.resume import ResumeAnalysis
from app.utils.resume_parser import extract_text_from_pdf, extract_text_from_docx, clean_text
from app.services.embedding_service import EmbeddingService
import os
import io
import openai
import json

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if OPENAI_API_KEY:
    openai.api_key = OPENAI_API_KEY

async def analyze_resume(user_id: str, file: UploadFile, job_description: str):
    # 1. Read file content
    content = await file.read()
    filename = file.filename
    ext = filename.split(".")[-1].lower()
    
    if ext == "pdf":
        resume_text = extract_text_from_pdf(content)
    elif ext in ["docx", "doc"]:
        resume_text = extract_text_from_docx(content)
    else:
        raise HTTPException(status_code=400, detail="Unsupported file format")
    
    if not resume_text:
        raise HTTPException(status_code=400, detail="Could not extract text from resume")

    resume_text = clean_text(resume_text)
    
    # 2. Compute ATS Score
    ats_score = 0.0
    similarity = EmbeddingService.compute_similarity(resume_text, job_description)
    ats_score = round(similarity * 100, 2)
    
    # 3. Generate Suggestions (LLM or Static)
    suggestions = []
    missing_skills = []
    matched_skills = []
    
    genai_api_key = os.getenv("GEMINI_API_KEY")
    if genai_api_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=genai_api_key)
            model = genai.GenerativeModel('gemini-1.5-flash')
            
            prompt = f"""
            You are an expert Resume Reviewer and ATS specialist.
            
            Job Description:
            {job_description[:2000]}
            
            Resume Text:
            {resume_text[:2000]}
            
            Analyze the resume against the job description.
            Return a JSON object with the following fields:
            - matched_skills: list of skills present in both.
            - missing_skills: list of important skills from JD missing in resume.
            - suggestions: list of specific improvements (max 5).
            
            JSON Output:
            """
            
            response = model.generate_content(prompt)
            result_text = response.text
            
            # Canvas logic for cleaning json
            if "```json" in result_text:
                result_text = result_text.split("```json")[1].split("```")[0]
            elif "```" in result_text:
                 result_text = result_text.split("```")[1].split("```")[0]
                 
            data = json.loads(result_text)
            suggestions = data.get("suggestions", [])
            missing_skills = data.get("missing_skills", [])
            matched_skills = data.get("matched_skills", [])
            
        except Exception as e:
            print(f"Gemini LLM Error: {e}")
            suggestions = ["Could not generate specific suggestions at this time."]
    elif OPENAI_API_KEY:
        # Keep OpenAI as backup if Gemini key is missing but OpenAI key exists
        try:
            prompt = f"""
            You are an expert Resume Reviewer and ATS specialist.
            
            Job Description:
            {job_description[:2000]}
            
            Resume Text:
            {resume_text[:2000]}
            
            Analyze the resume against the job description.
            Return a JSON object with the following fields:
            - matched_skills: list of skills present in both.
            - missing_skills: list of important skills from JD missing in resume.
            - suggestions: list of specific improvements (max 5).
            
            JSON Output:
            """
            
            response = await openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )
            
            result_text = response.choices[0].message.content
            # Basic parsing if markdown code blocks are used
            if "```json" in result_text:
                result_text = result_text.split("```json")[1].split("```")[0]
            elif "```" in result_text:
                 result_text = result_text.split("```")[1].split("```")[0]
                 
            data = json.loads(result_text)
            suggestions = data.get("suggestions", [])
            missing_skills = data.get("missing_skills", [])
            matched_skills = data.get("matched_skills", [])
            
        except Exception as e:
            print(f"LLM Error: {e}")
            suggestions = ["Could not generate specific suggestions at this time."]
    else:
        suggestions = ["Add more keywords from the job description.", "Quantify your achievements."]
    
    # 4. Save to DB
    analysis_data = {
        "user_id": user_id,
        "filename": filename,
        "job_description": job_description,
        "ats_score": ats_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "suggestions": suggestions,
        "resume_text": resume_text, # storing full text might be heavy, consider truncating if needed
        "created_at": datetime.utcnow()
    }
    
    db = get_database()
    new_analysis = await db.resume_analysis.insert_one(analysis_data)
    created_analysis = await db.resume_analysis.find_one({"_id": new_analysis.inserted_id})
    
    # Convert _id
    created_analysis["id"] = str(created_analysis["_id"])
    return created_analysis

async def get_user_analyses(user_id: str):
    db = get_database()
    analyses = await db.resume_analysis.find({"user_id": user_id}).sort("created_at", -1).to_list(length=100)
    for a in analyses:
        a["id"] = str(a["_id"])
    return analyses
