# Backend - Civic Issue Management System

FastAPI-based backend with AI/ML capabilities for civic issue management.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
uvicorn app.main:app --reload
```

The API will be available at http://localhost:8000

## API Documentation

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## ML Models

The backend includes several ML models:

1. **IssueCategorizer**: Categorizes issues into predefined categories
2. **PriorityPredictor**: Predicts issue priority (low, medium, high, critical)
3. **SentimentAnalyzer**: Analyzes sentiment from issue descriptions
4. **DuplicateDetector**: Detects duplicate or similar issues

## Database

SQLite database (`civic_issues.db`) is automatically created on first run.
