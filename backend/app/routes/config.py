from fastapi import APIRouter
from datetime import datetime
from ..schemas.config import ConfigResponse

router = APIRouter()

@router.get("/config", response_model=ConfigResponse)
async def get_config():
    return ConfigResponse(
        supported_entities=["email", "phone", "ip", "pan", "aadhaar", "credit_card"],
        redaction_modes=["full_masking", "partial_masking", "pseudonymization"],
        supported_file_types=["txt", "csv"],
        max_file_size_mb=5,
        generated_at=datetime.utcnow(),
    )
