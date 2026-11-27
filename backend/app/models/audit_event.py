from sqlalchemy import Column, Integer, String, DateTime, JSON
from datetime import datetime
from ..database import Base

class AuditEvent(Base):
    __tablename__ = "audit_events"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    event_type = Column(String, index=True)
    details = Column(JSON)  # Stores safe metadata (counts, mode, etc.)
