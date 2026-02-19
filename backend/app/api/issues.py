from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.issue import Issue
from app.schemas.issue import IssueCreate, IssueUpdate, IssueResponse
from app.ml import IssueCategorizer, PriorityPredictor, SentimentAnalyzer, DuplicateDetector

router = APIRouter()

# Initialize ML models (singleton pattern)
categorizer = IssueCategorizer()
priority_predictor = PriorityPredictor()
sentiment_analyzer = SentimentAnalyzer()
duplicate_detector = DuplicateDetector()


@router.post("/", response_model=IssueResponse, status_code=status.HTTP_201_CREATED)
def create_issue(issue: IssueCreate, db: Session = Depends(get_db)):
    """Create a new civic issue with AI/ML predictions"""
    try:
        # Combine title and description for ML processing
        combined_text = f"{issue.title} {issue.description}"
        
        # Get AI/ML predictions with error handling
        try:
            category_prediction = categorizer.predict(combined_text)
        except Exception as e:
            print(f"Error in category prediction: {e}")
            category_prediction = {"category": "Other", "confidence": 0.0}
        
        try:
            priority_prediction = priority_predictor.predict(combined_text, category_prediction.get("category"))
        except Exception as e:
            print(f"Error in priority prediction: {e}")
            priority_prediction = {"priority": "medium", "confidence": 0.0}
        
        try:
            sentiment = sentiment_analyzer.analyze(combined_text)
        except Exception as e:
            print(f"Error in sentiment analysis: {e}")
            sentiment = {"sentiment_label": "neutral", "sentiment_score": 0.0}
        
        # Check for duplicates
        try:
            existing_issues = db.query(Issue).filter(Issue.status != "closed").all()
            existing_issues_dict = [
                {"id": i.id, "title": i.title, "description": i.description}
                for i in existing_issues
            ]
            duplicate_check = duplicate_detector.find_duplicates(combined_text, existing_issues_dict)
        except Exception as e:
            print(f"Error in duplicate detection: {e}")
            duplicate_check = {"is_duplicate": False}
        
        # Create issue
        db_issue = Issue(
            title=issue.title,
            description=issue.description,
            location=issue.location,
            reporter_name=issue.reporter_name,
            reporter_email=issue.reporter_email,
            reporter_phone=issue.reporter_phone,
            category=category_prediction.get("category"),
            priority=priority_prediction.get("priority"),
            predicted_category=category_prediction.get("category"),
            predicted_priority=priority_prediction.get("priority"),
            sentiment_score=sentiment.get("sentiment_score"),
            sentiment_label=sentiment.get("sentiment_label"),
            confidence_score=category_prediction.get("confidence", 0.0),
            is_duplicate=duplicate_check.get("is_duplicate", False) if duplicate_check else False,
            duplicate_of=duplicate_check.get("duplicate_of") if duplicate_check and duplicate_check.get("is_duplicate") else None,
            image_url=getattr(issue, 'image_url', None),
        )
        
        db.add(db_issue)
        db.commit()
        db.refresh(db_issue)
        
        return db_issue
    except Exception as e:
        print(f"Error creating issue: {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to create issue: {str(e)}")


@router.get("/", response_model=List[IssueResponse])
def get_issues(
    skip: int = 0,
    limit: int = 100,
    status: str = None,
    category: str = None,
    priority: str = None,
    db: Session = Depends(get_db)
):
    """Get all issues with optional filters"""
    query = db.query(Issue)
    
    if status:
        query = query.filter(Issue.status == status)
    if category:
        query = query.filter(Issue.category == category)
    if priority:
        query = query.filter(Issue.priority == priority)
    
    issues = query.offset(skip).limit(limit).all()
    return issues


@router.get("/{issue_id}", response_model=IssueResponse)
def get_issue(issue_id: int, db: Session = Depends(get_db)):
    """Get a specific issue by ID"""
    issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    return issue


@router.put("/{issue_id}", response_model=IssueResponse)
def update_issue(issue_id: int, issue_update: IssueUpdate, db: Session = Depends(get_db)):
    """Update an issue"""
    db_issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not db_issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    # Update fields
    update_data = issue_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_issue, field, value)
    
    # If status changed to resolved, set resolved_at
    if "status" in update_data and update_data["status"] == "resolved":
        from datetime import datetime
        db_issue.resolved_at = datetime.utcnow()
    
    db.commit()
    db.refresh(db_issue)
    
    return db_issue


@router.delete("/{issue_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_issue(issue_id: int, db: Session = Depends(get_db)):
    """Delete an issue"""
    db_issue = db.query(Issue).filter(Issue.id == issue_id).first()
    if not db_issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    db.delete(db_issue)
    db.commit()
    return None


@router.get("/stats/summary")
def get_statistics(db: Session = Depends(get_db)):
    """Get statistics about issues"""
    total = db.query(Issue).count()
    by_status = {}
    by_category = {}
    by_priority = {}
    
    issues = db.query(Issue).all()
    
    for issue in issues:
        # Count by status
        by_status[issue.status] = by_status.get(issue.status, 0) + 1
        
        # Count by category
        cat = issue.category or "Uncategorized"
        by_category[cat] = by_category.get(cat, 0) + 1
        
        # Count by priority
        pri = issue.priority or "medium"
        by_priority[pri] = by_priority.get(pri, 0) + 1
    
    return {
        "total_issues": total,
        "by_status": by_status,
        "by_category": by_category,
        "by_priority": by_priority
    }
