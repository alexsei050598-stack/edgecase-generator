from fastapi import APIRouter
from src.backend.models import GenerateRequest, GenerateResponse
from src.backend.services.generator import generate_items

router = APIRouter(prefix="/api", tags=["generator"])


@router.get("/health")
def health():
    return {"status": "ok"}


@router.get("/generate")
def generate_demo():
    return {
        "message": "Generator работает 🚀",
        "cases": [
            "Перевод при плохом интернете",
            "Двойное нажатие на кнопку",
            "Баланс = 0.01",
            "Сессия истекла во время операции",
        ],
    }


@router.post("/generate", response_model=GenerateResponse)
def generate(payload: GenerateRequest):
    items = generate_items(payload)
    return GenerateResponse(
        feature_name=payload.feature_name,
        total=len(items),
        output_format=payload.output_format,
        items=items,
    )
