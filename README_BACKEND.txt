Как запускать backend:

1. Перейди в корень проекта:
   cd /Users/pontophone/Desktop/edgecase_project

2. Замени папку src/backend файлами из этого архива.

3. Убедись, что requirements.txt тоже заменен при необходимости.

4. Запуск:
   uvicorn src.backend.main:app --reload

Полезные ссылки:
- http://127.0.0.1:8000/
- http://127.0.0.1:8000/docs
- http://127.0.0.1:8000/api/health
- http://127.0.0.1:8000/api/generate

Пример POST /api/generate:
{
  "feature_name": "Перевод по номеру телефона",
  "domain": "banking",
  "scenario_types": ["negative", "non_functional", "boundary", "behavioral"],
  "output_format": "test_cases",
  "max_items": 6
}
