from sentence_transformers import SentenceTransformer, util
import numpy as np

# Load model globally to avoid reloading on every request
# 'all-MiniLM-L6-v2' is a good balance of speed and accuracy for semantic similarity
try:
    model = SentenceTransformer('all-MiniLM-L6-v2')
except Exception as e:
    print(f"Failed to load sentence-transformers model: {e}")
    model = None

class EmbeddingService:
    @staticmethod
    def get_embedding(text: str) -> list:
        if not model:
            return []
        embedding = model.encode(text, convert_to_tensor=True)
        return embedding.tolist()

    @staticmethod
    def compute_similarity(text1: str, text2: str) -> float:
        if not model:
            return 0.0
        
        # Compute embeddings
        emb1 = model.encode(text1, convert_to_tensor=True)
        emb2 = model.encode(text2, convert_to_tensor=True)
        
        # Compute cosine similarity
        cosine_scores = util.cos_sim(emb1, emb2)
        
        # Extract scalar value
        return float(cosine_scores.item())

    @staticmethod
    def calculate_missing_skills(resume_text: str, job_description: str) -> dict:
        # Placeholder for simple keyword matching or LLM-based extraction
        # For now, we will use simple keyword matching if a list is provided,
        # otherwise rely on LLM for detailed skill analysis.
        return {}
