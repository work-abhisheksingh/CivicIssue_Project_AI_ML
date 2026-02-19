import pickle
import os
from typing import Dict, List
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
import numpy as np


class IssueCategorizer:
    """ML model for categorizing civic issues"""
    
    def __init__(self):
        self.model = None
        self.vectorizer = None
        self.categories = [
            "Roads & Infrastructure",
            "Water Supply",
            "Sanitation & Waste Management",
            "Street Lights",
            "Traffic & Transportation",
            "Public Safety",
            "Environment & Pollution",
            "Electricity",
            "Parks & Public Spaces",
            "Housing & Slums",
            "Education",
            "Healthcare",
            "Drainage & Water Logging",
            "Other"
        ]
        # Use absolute path relative to this file
        base_dir = Path(__file__).parent.parent.parent
        models_dir = base_dir / "app" / "ml" / "models"
        self.model_path = models_dir / "categorizer.pkl"
        self._initialize_model()
    
    def _initialize_model(self):
        """Initialize or load the categorization model"""
        try:
            if self.model_path.exists():
                with open(self.model_path, 'rb') as f:
                    self.model = pickle.load(f)
            else:
                # Create a simple pipeline
                self.model = Pipeline([
                    ('tfidf', TfidfVectorizer(max_features=1000, ngram_range=(1, 2))),
                    ('clf', MultinomialNB())
                ])
                # Train with sample data
                self._train_with_sample_data()
                # Save the model
                self.model_path.parent.mkdir(parents=True, exist_ok=True)
                with open(self.model_path, 'wb') as f:
                    pickle.dump(self.model, f)
        except Exception as e:
            print(f"Warning: Could not initialize categorizer model: {e}")
            # Create a fallback model
            self.model = Pipeline([
                ('tfidf', TfidfVectorizer(max_features=1000, ngram_range=(1, 2))),
                ('clf', MultinomialNB())
            ])
            self._train_with_sample_data()
    
    def _train_with_sample_data(self):
        """Train model with sample Indian civic issue data"""
        sample_texts = [
            "Road mein potholes hai aur repair ki zarurat hai",
            "Road has potholes and needs repair",
            "Garbage collection nahi ho rahi 3 din se",
            "Garbage not collected for 3 days",
            "Traffic signal kaam nahi kar raha intersection par",
            "Traffic signal not working at intersection",
            "Street lights kharab hai raat ko andhera rehta hai",
            "Street lights are broken",
            "Illegal dumping ho rahi hai public park mein",
            "Illegal dumping in public park",
            "Paani ki supply band hai 2 din se",
            "Water supply interrupted for 2 days",
            "Playground equipment kharab hai",
            "Playground equipment damaged",
            "Slum area mein basic facilities nahi hai",
            "Basic facilities missing in slum area",
            "School building ki renovation ki zarurat hai",
            "School building needs renovation",
            "Hospital mein waiting time bahut zyada hai",
            "Hospital waiting time too long",
            "Water logging ho rahi hai baarish ke baad",
            "Water logging after rain",
            "Drainage system blocked hai",
            "Drainage system blocked",
            "Electricity supply irregular hai",
            "Irregular electricity supply",
            "Public toilet saaf nahi hai",
            "Public toilet not clean",
        ]
        sample_labels = [
            "Roads & Infrastructure",
            "Roads & Infrastructure",
            "Sanitation & Waste Management",
            "Sanitation & Waste Management",
            "Traffic & Transportation",
            "Traffic & Transportation",
            "Street Lights",
            "Street Lights",
            "Environment & Pollution",
            "Environment & Pollution",
            "Water Supply",
            "Water Supply",
            "Parks & Public Spaces",
            "Parks & Public Spaces",
            "Housing & Slums",
            "Housing & Slums",
            "Education",
            "Education",
            "Healthcare",
            "Healthcare",
            "Drainage & Water Logging",
            "Drainage & Water Logging",
            "Drainage & Water Logging",
            "Drainage & Water Logging",
            "Electricity",
            "Electricity",
            "Sanitation & Waste Management",
            "Sanitation & Waste Management",
        ]
        self.model.fit(sample_texts, sample_labels)
    
    def predict(self, text: str) -> Dict[str, any]:
        """Predict category for given text"""
        if not text:
            return {"category": "Other", "confidence": 0.0}
        
        # Combine title and description if needed
        combined_text = text if isinstance(text, str) else f"{text.get('title', '')} {text.get('description', '')}"
        
        # Get prediction probabilities
        proba = self.model.predict_proba([combined_text])[0]
        predicted_idx = np.argmax(proba)
        confidence = float(proba[predicted_idx])
        category = self.model.classes_[predicted_idx]
        
        return {
            "category": category,
            "confidence": confidence,
            "all_probabilities": dict(zip(self.model.classes_, proba.tolist()))
        }
