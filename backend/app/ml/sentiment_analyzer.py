from typing import Dict
import re


class SentimentAnalyzer:
    """Simple sentiment analysis for civic issues"""
    
    def __init__(self):
        # Simple keyword-based sentiment analysis
        # In production, you'd use transformers or VADER
        self.positive_words = [
            "good", "great", "excellent", "thank", "appreciate", "helpful",
            "improved", "better", "satisfied", "pleased", "wonderful"
        ]
        self.negative_words = [
            "bad", "terrible", "awful", "horrible", "disgusting", "angry",
            "frustrated", "disappointed", "broken", "damaged", "urgent",
            "emergency", "dangerous", "unsafe", "critical"
        ]
        self.urgent_words = [
            "urgent", "emergency", "immediate", "critical", "dangerous",
            "unsafe", "hazard", "fire", "flood", "collapse"
        ]
    
    def analyze(self, text: str) -> Dict[str, any]:
        """Analyze sentiment of the text"""
        if not text:
            return {
                "sentiment_label": "neutral",
                "sentiment_score": 0.0
            }
        
        text_lower = text.lower()
        
        # Count positive and negative words
        positive_count = sum(1 for word in self.positive_words if word in text_lower)
        negative_count = sum(1 for word in self.negative_words if word in text_lower)
        urgent_count = sum(1 for word in self.urgent_words if word in text_lower)
        
        # Calculate sentiment score (-1 to 1)
        total_words = len(text.split())
        if total_words == 0:
            sentiment_score = 0.0
        else:
            sentiment_score = (positive_count - negative_count) / max(total_words, 1)
            sentiment_score = max(-1.0, min(1.0, sentiment_score))
        
        # Determine label
        if urgent_count > 0 or negative_count > positive_count * 2:
            sentiment_label = "negative"
        elif positive_count > negative_count * 2:
            sentiment_label = "positive"
        else:
            sentiment_label = "neutral"
        
        return {
            "sentiment_label": sentiment_label,
            "sentiment_score": round(sentiment_score, 3),
            "positive_count": positive_count,
            "negative_count": negative_count,
            "urgent_count": urgent_count
        }
