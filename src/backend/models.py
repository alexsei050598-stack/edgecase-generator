from typing import List, Literal
from pydantic import BaseModel, Field


ScenarioType = Literal["negative", "non_functional", "boundary", "behavioral", "functional"]
OutputFormat = Literal["ideas", "checklist", "test_cases"]


class GenerateRequest(BaseModel):
    feature_name: str = Field(..., min_length=2)
    domain: str = "banking"
    scenario_types: List[ScenarioType] = Field(
        default_factory=lambda: ["negative", "non_functional", "boundary", "behavioral"]
    )
    output_format: OutputFormat = "test_cases"
    max_items: int = Field(8, ge=1, le=30)


class GeneratedItem(BaseModel):
    title: str
    category: str
    priority: str
    steps: List[str] = Field(default_factory=list)
    expected_result: str = ""
    notes: str = ""


class GenerateResponse(BaseModel):
    feature_name: str
    total: int
    output_format: OutputFormat
    items: List[GeneratedItem]
