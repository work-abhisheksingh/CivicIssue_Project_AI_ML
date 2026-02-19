from typing import List, Dict, Optional
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np


class DuplicateDetector:
    """Detect duplicate or similar issues"""
    
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=500, ngram_range=(1, 2))
        self.similarity_threshold = 0.7  # 70% similarity threshold
    
    def find_duplicates(self, new_text: str, existing_issues: List[Dict]) -> Optional[Dict]:
        """Find if the new issue is a duplicate of existing issues"""
        if not existing_issues or not new_text:
            return None
        
        # Extract texts from existing issues
        existing_texts = [
            f"{issue.get('title', '')} {issue.get('description', '')}"
            for issue in existing_issues
        ]
        
        # Vectorize all texts
        all_texts = existing_texts + [new_text]
        try:
            vectors = self.vectorizer.fit_transform(all_texts)
        except ValueError:
            # Handle case where vectorizer fails
            return None
        
        # Calculate similarity with the new issue
        new_vector = vectors[-1]
        existing_vectors = vectors[:-1]
        
        similarities = cosine_similarity(new_vector, existing_vectors)[0]
        
        # Find the most similar issue
        max_similarity_idx = np.argmax(similarities)
        max_similarity = similarities[max_similarity_idx]
        
        if max_similarity >= self.similarity_threshold:
            return {
                "is_duplicate": True,
                "duplicate_of": existing_issues[max_similarity_idx].get('id'),
                "similarity_score": float(max_similarity),
                "similar_issue": existing_issues[max_similarity_idx]
            }
        
        return {
            "is_duplicate": False,
            "similarity_score": float(max_similarity) if len(similarities) > 0 else 0.0
        }
