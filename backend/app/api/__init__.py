from fastapi import APIRouter
from . import issues, upload

api_router = APIRouter()
api_router.include_router(issues.router, prefix="/issues", tags=["issues"])
api_router.include_router(upload.router, prefix="", tags=["upload"])
