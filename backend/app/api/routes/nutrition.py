"""Nutrition analysis endpoints."""

import asyncio
import base64
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.models.nutrition import AnalysisResponse, QuestionRequest, QuestionResponse
from app.services.nutrition_chain import get_fda_chain, get_qa_chain

router = APIRouter(prefix="/api", tags=["nutrition"])


@router.post("/analyze-initial", response_model=AnalysisResponse)
async def analyze_initial(file: UploadFile = File(...)):
    """
    Analyze uploaded food image with parallel FDA label + context generation.

    This endpoint runs two analyses in parallel:
    1. FDA nutrition label generation (structured output)
    2. General nutritional context (conversational)
    """
    # Validate file type
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    # Read and encode image
    image_data = await file.read()
    image_base64 = base64.b64encode(image_data).decode("utf-8")

    # Run parallel analysis
    fda_result, context_result = await asyncio.gather(
        get_fda_chain().analyze(image_base64),
        get_qa_chain().answer(image_base64, question=None),
    )

    return AnalysisResponse(
        nutrition_facts=fda_result,
        general_context=context_result,
    )


@router.post("/ask-question", response_model=QuestionResponse)
async def ask_question(request: QuestionRequest):
    """
    Answer a specific question about the food using fresh vision analysis.

    Each question triggers a new vision analysis to ensure accuracy.
    """
    answer = await get_qa_chain().answer(
        image_base64=request.image_base64,
        question=request.question,
    )

    return QuestionResponse(answer=answer)
