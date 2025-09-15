import os


class Settings:
    def __init__(self):
        self.DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./scores.db")
        self.CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")
        self.ENVIRONMENT = os.getenv("ENVIRONMENT", "development")
        self.PORT = int(os.getenv("PORT", "8000"))

settings = Settings()