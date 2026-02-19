import pickle
import os
from typing import Dict
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
import numpy as np


class PriorityPredictor:
    """ML model for predicting issue priority"""
    
    def __init__(self):
        self.model = None
        self.priorities = ["low", "medium", "high", "critical"]
        # Use absolute path relative to this file
        base_dir = Path(__file__).parent.parent.parent
        models_dir = base_dir / "app" / "ml" / "models"
        self.model_path = models_dir / "priority_predictor.pkl"
        self._initialize_model()
    
    def _initialize_model(self):
        """Initialize or load the priority prediction model"""
        try:
            if self.model_path.exists():
                with open(self.model_path, 'rb') as f:
                    self.model = pickle.load(f)
            else:
                self.model = Pipeline([
                    ('tfidf', TfidfVectorizer(max_features=1000, ngram_range=(1, 2))),
                    ('clf', RandomForestClassifier(n_estimators=100, random_state=42))
                ])
                self._train_with_sample_data()
                self.model_path.parent.mkdir(parents=True, exist_ok=True)
                with open(self.model_path, 'wb') as f:
                    pickle.dump(self.model, f)
        except Exception as e:
            print(f"Warning: Could not initialize priority predictor model: {e}")
            # Create a fallback model
            self.model = Pipeline([
                ('tfidf', TfidfVectorizer(max_features=1000, ngram_range=(1, 2))),
                ('clf', RandomForestClassifier(n_estimators=100, random_state=42))
            ])
            self._train_with_sample_data()
    
    def _train_with_sample_data(self):
        """Train model with sample Indian priority data"""
        sample_texts = [
            "Minor pothole on side street",
            "Chhoti si pothole side street mein",
            "Garbage not collected",
            "Kachra collection nahi ho rahi",
            "Major road collapse blocking traffic",
            "Bada road collapse traffic block kar raha hai",
            "Broken street light",
            "Street light kharab hai",
            "Severe flooding in residential area",
            "Residential area mein bahut flooding hai",
            "Water main break affecting entire colony",
            "Paani ka main pipe tut gaya puri colony mein",
            "Playground swing broken",
            "Playground ka swing kharab hai",
            "Building fire hazard reported",
            "Building mein fire hazard report hua",
            "School bus route unsafe",
            "School bus route unsafe hai",
            "Hospital emergency services down",
            "Hospital emergency services band hai",
            "Electricity pole fallen on road",
            "Bijli ka pole gir gaya road par",
        ]
        sample_labels = [
            "low",
            "low",
            "medium",
            "medium",
            "high",
            "high",
            "low",
            "low",
            "critical",
            "critical",
            "critical",
            "critical",
            "low",
            "low",
            "critical",
            "critical",
            "high",
            "high",
            "critical",
            "critical",
            "critical",
            "critical",
        ]
        self.model.fit(sample_texts, sample_labels)
    
    def predict(self, text: str, category: str = None) -> Dict[str, any]:
        """Predict priority for given text"""
        if not text:
            return {"priority": "medium", "confidence": 0.0}
        
        combined_text = text if isinstance(text, str) else f"{text.get('title', '')} {text.get('description', '')}"
        
        # Add category context if available
        if category:
            combined_text = f"{category} {combined_text}"
        
        proba = self.model.predict_proba([combined_text])[0]
        predicted_idx = np.argmax(proba)
        confidence = float(proba[predicted_idx])
        priority = self.model.classes_[predicted_idx]
        
        return {
            "priority": priority,
            "confidence": confidence,
            "all_probabilities": dict(zip(self.model.classes_, proba.tolist()))
        }
