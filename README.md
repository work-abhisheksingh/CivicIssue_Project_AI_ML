# नगर समस्या प्रबंधन / Civic Issue Management System

An AI/ML-powered platform for managing civic issues in India with intelligent categorization, priority prediction, sentiment analysis, and duplicate detection. Supports both Hindi and English languages.

भारत में नागरिक समस्याओं के प्रबंधन के लिए AI/ML-संचालित प्लेटफॉर्म जिसमें बुद्धिमान वर्गीकरण, प्राथमिकता भविष्यवाणी, भावना विश्लेषण और डुप्लिकेट पहचान शामिल है। हिंदी और अंग्रेजी दोनों भाषाओं का समर्थन करता है।

## Features

- **Issue Management**: Create, update, and track civic issues
- **AI-Powered Categorization**: Automatically categorize issues using ML models
- **Priority Prediction**: Predict issue priority based on content and context
- **Sentiment Analysis**: Analyze citizen sentiment from issue descriptions
- **Duplicate Detection**: Identify similar or duplicate issues
- **Modern UI**: Beautiful React-based frontend
- **RESTful API**: FastAPI backend with comprehensive endpoints

## Tech Stack

### Backend
- Python 3.9+
- FastAPI (Web framework)
- SQLAlchemy (ORM)
- scikit-learn (ML models)
- Transformers (NLP models)
- SQLite (Database)

### Frontend
- React 18+
- TypeScript
- Tailwind CSS
- Axios (HTTP client)
- React Router

## Project Structure

```
Civic_Issue_Management/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── api/
│   │   ├── ml/
│   │   └── database.py
│   ├── requirements.txt
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   ├── package.json
│   └── README.md
└── README.md
```

## Quick Start

### Prerequisites
- Python 3.9 or higher
- Node.js 16+ and npm
- Git (optional)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
uvicorn app.main:app --reload
```

The API will be available at http://localhost:8000
API documentation: http://localhost:8000/docs

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at http://localhost:3000

## Usage

1. Start the backend server first (runs on http://localhost:8000)
2. Start the frontend development server (runs on http://localhost:3000)
3. Access the application at http://localhost:3000
4. Use the "Report Issue" button to create new issues
5. View all issues, filter by status/priority/category
6. Check the Dashboard for statistics

## API Documentation

Once the backend is running, visit http://localhost:8000/docs for interactive API documentation.

## License

MIT
