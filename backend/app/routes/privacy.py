from fastapi import APIRouter
from datetime import datetime
from ..schemas.privacy import PrivacyResponse

router = APIRouter()

@router.get("/privacy", response_model=PrivacyResponse)
async def get_privacy():
    return PrivacyResponse(
        client_side_processing=True,
        document_uploads_disabled=True,
        raw_pii_storage_disabled=True,
        external_ai_processing_disabled=True,
        generated_at=datetime.utcnow(),
    )
