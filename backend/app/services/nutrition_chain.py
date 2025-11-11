"""LangChain vision chains for nutrition analysis.

This module provides two chains:
1. FDA Label Chain - Generates structured nutrition facts
2. Q&A Chain - Answers conversational questions about food
"""

import os
from pathlib import Path
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage
from app.models.nutrition import NutritionFacts


# Load prompts from markdown files
def load_prompt(filename: str) -> str:
    """Load system prompt from markdown file."""
    prompt_path = Path(__file__).parent.parent / "prompts" / filename
    with open(prompt_path, "r") as f:
        return f.read()


# Initialize OpenAI model with GPT-5-mini
def get_llm(temperature: float = 0.7) -> ChatOpenAI:
    """Get ChatOpenAI instance with GPT-5-mini."""
    return ChatOpenAI(
        model="gpt-5-mini",
        temperature=temperature,
        api_key=os.getenv("OPENAI_API_KEY"),
    )


# FDA Label Chain - Structured output
class FDALabelChain:
    """Chain for generating FDA nutrition label from food image."""

    def __init__(self):
        self.system_prompt = load_prompt("fda_label.md")
        self.llm = get_llm(temperature=0.0)  # Lower temp for structured data
        self.structured_llm = self.llm.with_structured_output(NutritionFacts)

    async def analyze(self, image_base64: str) -> NutritionFacts:
        """Analyze image and return structured nutrition facts."""
        messages = [
            HumanMessage(
                content=[
                    {"type": "text", "text": self.system_prompt},
                    {
                        "type": "image_url",
                        "image_url": {"url": f"data:image/jpeg;base64,{image_base64}"},
                    },
                ]
            )
        ]
        return await self.structured_llm.ainvoke(messages)


# Q&A Chain - Conversational responses
class QAChain:
    """Chain for answering questions about food nutrition."""

    def __init__(self):
        self.system_prompt = load_prompt("qa_assistant.md")
        self.llm = get_llm(temperature=0.0)  # Higher temp for conversational

    async def answer(self, image_base64: str, question: str = None) -> str:
        """Answer question about the food in the image."""
        # Build message content
        content = [
            {"type": "text", "text": self.system_prompt},
            {
                "type": "image_url",
                "image_url": {"url": f"data:image/jpeg;base64,{image_base64}"},
            },
        ]

        # Add question or request general description
        if question:
            content.append({"type": "text", "text": f"\n\nUser Question: {question}"})
        else:
            content.append(
                {
                    "type": "text",
                    "text": "\n\nProvide a brief general description of this food item, including main ingredients and overall nutritional profile.",
                }
            )

        messages = [HumanMessage(content=content)]
        response = await self.llm.ainvoke(messages)
        return response.content


# Lazy initialization of chains
_fda_chain = None
_qa_chain = None


def get_fda_chain() -> FDALabelChain:
    """Get or create FDA chain instance."""
    global _fda_chain
    if _fda_chain is None:
        _fda_chain = FDALabelChain()
    return _fda_chain


def get_qa_chain() -> QAChain:
    """Get or create Q&A chain instance."""
    global _qa_chain
    if _qa_chain is None:
        _qa_chain = QAChain()
    return _qa_chain


# Convenience exports
fda_chain = get_fda_chain
qa_chain = get_qa_chain
