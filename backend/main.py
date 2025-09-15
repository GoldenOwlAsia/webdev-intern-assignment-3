from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .core.db import Base, engine
from .api import router_students, router_reports

# Tạo bảng (nếu chưa có)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="G-Scores API (FastAPI + OOP)")

# CORS
origins = [o.strip() for o in settings.CORS_ORIGINS.split(",")] if settings.CORS_ORIGINS else ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

# Routers
app.include_router(router_students.router)
app.include_router(router_reports.router)

@app.get("/")
def root():
    return {"ok": True, "service": "G-Scores API"}
