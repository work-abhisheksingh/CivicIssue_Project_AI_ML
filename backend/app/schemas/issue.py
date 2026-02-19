from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime


class IssueBase(BaseModel):
    title: str = Field(..., min_length=5, max_length=200)
    description: str = Field(..., min_length=10)
    location: Optional[str] = None
    reporter_name: Optional[str] = None
    reporter_email: Optional[EmailStr] = None
    reporter_phone: Optional[str] = None


class IssueCreate(IssueBase):
    pass


class IssueUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=5, max_length=200)
    description: Optional[str] = Field(None, min_length=10)
    category: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    location: Optional[str] = None


class IssueResponse(IssueBase):
    id: int
    category: Optional[str]
    priority: Optional[str]
    status: str
    predicted_category: Optional[str]
    predicted_priority: Optional[str]
    sentiment_score: Optional[float]
    sentiment_label: Optional[str]
    confidence_score: Optional[float]
    is_duplicate: bool
    duplicate_of: Optional[int]
    image_url: Optional[str]
    created_at: datetime
    updated_at: Optional[datetime]
    resolved_at: Optional[datetime]

    class Config:
        from_attributes = True
