"""Pydantic models for nutrition analysis.

This module defines the structured output models for FDA-compliant nutrition labels.
"""

from typing import Optional
from pydantic import BaseModel, Field


class ServingInfo(BaseModel):
    """Serving size information."""

    size: str = Field(description="Serving size in household measure (e.g., '1 cup', '2 pieces')")
    metric: Optional[str] = Field(default=None, description="Serving size in metric (e.g., '240g')")
    servings_per_container: Optional[float] = Field(default=None, description="Number of servings in container")


class Nutrient(BaseModel):
    """Individual nutrient with amount and % Daily Value."""

    amount: str = Field(description="Amount of nutrient (e.g., '5g', '300mg')")
    daily_value_percent: Optional[int] = Field(default=None, description="Percent Daily Value (0-100+)")


class NutritionFacts(BaseModel):
    """FDA-compliant Nutrition Facts Label structure."""

    # Serving information
    serving_info: ServingInfo = Field(description="Serving size and container information")

    # Calories
    calories: int = Field(description="Calories per serving")

    # Fats
    total_fat: Nutrient = Field(description="Total fat content")
    saturated_fat: Nutrient = Field(description="Saturated fat content")
    trans_fat: str = Field(description="Trans fat amount (e.g., '0g')")

    # Cholesterol and Sodium
    cholesterol: Nutrient = Field(description="Cholesterol content")
    sodium: Nutrient = Field(description="Sodium content")

    # Carbohydrates
    total_carbohydrates: Nutrient = Field(description="Total carbohydrates")
    dietary_fiber: Nutrient = Field(description="Dietary fiber content")
    total_sugars: str = Field(description="Total sugars amount (e.g., '12g')")
    added_sugars: Nutrient = Field(description="Added sugars (distinct from natural sugars)")

    # Protein
    protein: str = Field(description="Protein amount (e.g., '8g')")

    # Vitamins and Minerals
    vitamin_d: Nutrient = Field(description="Vitamin D content")
    calcium: Nutrient = Field(description="Calcium content")
    iron: Nutrient = Field(description="Iron content")
    potassium: Nutrient = Field(description="Potassium content")

    # Additional context
    food_description: str = Field(description="Brief description of the food item")


class AnalysisResponse(BaseModel):
    """Response for initial analysis endpoint."""

    nutrition_facts: NutritionFacts = Field(description="Structured FDA nutrition label")
    general_context: str = Field(description="General description and context about the food")


class QuestionRequest(BaseModel):
    """Request for asking a question about the food."""

    image_base64: str = Field(description="Base64 encoded image data")
    question: str = Field(description="User's question about the food")


class QuestionResponse(BaseModel):
    """Response for question endpoint."""

    answer: str = Field(description="Answer to the user's question")
