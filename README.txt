Заменить файлы:
- src/backend/services/generator.py
- src/backend/routes/generate.py

Запуск:
uvicorn src.backend.main:app --reload

Проверка:
http://127.0.0.1:8000/docs

Тестовый body:
{
  "feature_name": "Оплата услуг",
  "domain": "banking",
  "scenario_types": ["negative", "non_functional", "boundary", "behavioral", "functional"],
  "output_format": "test_cases",
  "max_items": 8
}
