import os
import json
import openai
from datetime import datetime
from app.utils.db import get_database
from app.models.interview import InterviewPractice

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if OPENAI_API_KEY:
    openai.api_key = OPENAI_API_KEY

async def generate_questions(role: str, level: str) -> list:
    genai_api_key = os.getenv("GEMINI_API_KEY")
    
    if genai_api_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=genai_api_key)
            model = genai.GenerativeModel('gemini-1.5-flash')
            
            prompt = f"Generate 5 technical interview questions for a {level} {role} position. Return a JSON list of strings."
            response = model.generate_content(prompt)
            content = response.text
             # Basic clean up if needed
            if "```json" in content:
                content = content.split("```json")[1].split("```")[0]
            elif "```" in content:
                content = content.split("```")[1].split("```")[0]
            return json.loads(content)
        except Exception as e:
            print(f"Gemini generation error: {e}")
            return [f"Tell me about your experience as a {role}.", "What is your biggest strength?", "Describe a challenging project."]
            
    elif OPENAI_API_KEY:
        try:
            prompt = f"Generate 5 technical interview questions for a {level} {role} position. Return a JSON list of strings."
            response = await openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7
            )
            content = response.choices[0].message.content
             # Basic clean up if needed
            if "```json" in content:
                content = content.split("```json")[1].split("```")[0]
            elif "```" in content:
                content = content.split("```")[1].split("```")[0]
            return json.loads(content)
        except Exception as e:
            print(f"Error generating questions: {e}")
            return [f"Tell me about your experience as a {role}.", "What is your biggest strength?", "Describe a challenging project."]
    else:
        return [
            f"Explain the core concepts of {role}.",
            f"How do you handle data inconsistency in {role} projects?",
            "What prior experience do you have?",
            "Describe a time you solved a complex problem.",
            "What tools do you prefer for this role?"
        ]

async def evaluate_answer(user_id: str, role: str, question: str, answer: str) -> InterviewPractice:
    score = 5.0
    feedback = "Good attempt. Try to be more specific."
    
    genai_api_key = os.getenv("GEMINI_API_KEY")

    if genai_api_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=genai_api_key)
            model = genai.GenerativeModel('gemini-1.5-flash')
            
            prompt = f"""
            Role: {role}
            Question: {question}
            Candidate Answer: {answer}
            
            Evaluate the answer. Provide:
            - score (0-10)
            - feedback (constructive criticism)
            
            Return JSON:
            {{
                "score": float,
                "feedback": "string"
            }}
            """
            response = model.generate_content(prompt)
            content = response.text
            if "```json" in content:
                content = content.split("```json")[1].split("```")[0]
            elif "```" in content:
                content = content.split("```")[1].split("```")[0]
            
            data = json.loads(content)
            score = data.get("score", 5.0)
            feedback = data.get("feedback", feedback)
        except Exception as e:
            print(f"Gemini evaluation error: {e}")

    elif OPENAI_API_KEY:
        try:
            prompt = f"""
            Role: {role}
            Question: {question}
            Candidate Answer: {answer}
            
            Evaluate the answer. Provide:
            - score (0-10)
            - feedback (constructive criticism)
            
            Return JSON:
            {{
                "score": float,
                "feedback": "string"
            }}
            """
            response = await openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )
            content = response.choices[0].message.content
            if "```json" in content:
                content = content.split("```json")[1].split("```")[0]
            elif "```" in content:
                content = content.split("```")[1].split("```")[0]
            
            data = json.loads(content)
            score = data.get("score", 5.0)
            feedback = data.get("feedback", feedback)
        except Exception as e:
            print(f"Error evaluating answer: {e}")
    
    # Save to DB
    record = {
        "user_id": user_id,
        "role": role,
        "question": question,
        "user_answer": answer,
        "feedback": feedback,
        "score": score,
        "created_at": datetime.utcnow()
    }
    
    db = get_database()
    new_record = await db.interview_practice.insert_one(record)
    saved_record = await db.interview_practice.find_one({"_id": new_record.inserted_id})
    saved_record["id"] = str(saved_record["_id"])
    return saved_record

async def get_user_interviews(user_id: str):
    db = get_database()
    interviews = await db.interview_practice.find({"user_id": user_id}).sort("created_at", -1).to_list(length=50)
    for i in interviews:
        i["id"] = str(i["_id"])
    return interviews
