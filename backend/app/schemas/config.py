from pydantic import BaseModel
from datetime import datetime
from typing import List

class ConfigResponse(BaseModel):
    supported_entities: List[str]
    redaction_modes: List[str]
    supported_file_types: List[str]
    max_file_size_mb: int
    generated_at: datetime

    class Config:
        orm_mode = True
