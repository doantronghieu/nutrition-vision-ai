"""Application configuration."""

import os
from functools import lru_cache


class Settings:
    """Application settings."""

    # API Config
    API_TITLE: str = "Nutrition Chatbot API"
    API_VERSION: str = "1.0.0"
    API_DESCRIPTION: str = "Vision-based food nutrition analysis API"

    # CORS
    ALLOWED_ORIGINS: list[str] = ["http://localhost:3000"]

    # OpenAI
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

    # File Upload
    MAX_FILE_SIZE: int = 10 * 1024 * 1024  # 10MB


@lru_cache
def get_settings() -> Settings:
    """Get cached settings instance."""
    return Settings()
