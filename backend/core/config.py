from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    # đổi được bằng ENV: DATABASE_URL, CORS_ORIGINS (","-separated)
    DATABASE_URL: str = "sqlite:///./scores.db"
    CORS_ORIGINS: str = "*"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
