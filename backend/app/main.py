from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base, get_db
from .models import audit_event
from .routes import health, config, privacy, audit, analytics

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="PII Sentinel Pro Backend", version="0.1.0")

# CORS – allow only local origins (frontend runs on localhost)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, prefix="/api", tags=["Health"])
app.include_router(config.router, prefix="/api", tags=["Config"])
app.include_router(privacy.router, prefix="/api", tags=["Privacy"])
app.include_router(audit.router, prefix="/api", tags=["Audit"])
app.include_router(analytics.router, prefix="/api", tags=["Analytics"])
