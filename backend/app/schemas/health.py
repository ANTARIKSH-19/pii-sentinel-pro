from pydantic import BaseModel
from datetime import datetime

class HealthResponse(BaseModel):
    status: str
    version: str
    timestamp: datetime

    class Config:
        orm_mode = True
