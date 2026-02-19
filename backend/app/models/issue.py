from sqlalchemy import Column, Integer, String, Text, DateTime, Float, Boolean
from sqlalchemy.sql import func
from app.database import Base


class Issue(Base):
    __tablename__ = "issues"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False, index=True)
    description = Column(Text, nullable=False)
    category = Column(String(100), index=True)
    priority = Column(String(20), index=True)  # low, medium, high, critical
    status = Column(String(20), default="open", index=True)  # open, in_progress, resolved, closed
    location = Column(String(200))
    reporter_name = Column(String(100))
    reporter_email = Column(String(100))
    reporter_phone = Column(String(20))
    
    # AI/ML predictions
    predicted_category = Column(String(100))
    predicted_priority = Column(String(20))
    sentiment_score = Column(Float)  # -1 to 1
    sentiment_label = Column(String(20))  # positive, neutral, negative
    confidence_score = Column(Float)  # 0 to 1
    
    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    resolved_at = Column(DateTime(timezone=True), nullable=True)
    
    # Flags
    is_duplicate = Column(Boolean, default=False)
    duplicate_of = Column(Integer, nullable=True)
    
    # Images
    image_url = Column(String(500), nullable=True)  # Path to uploaded image
