# Edge Case Generator v3/v4 Banking

Banking-focused edge-case generator for QA work.

## Run
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn src.backend.main:app --reload
```

Open:
- http://127.0.0.1:8000
- http://127.0.0.1:8000/docs

## Features
- Banking domains and intents:
  - service payments
  - transfers by phone number
  - OTP authorization
  - autopay and favorites
  - payment history, operation details, checks, expense analytics
  - service search and recent queries
  - card flows: card details, internet-payments toggle, subscriptions/services, default account, PIN change, blocking, Visa+
  - bank account flows: account details, requisites, default account
- Output formats:
  - `ideas`
  - `test_cases`
  - `checklist`
- Scenario categories:
  - `negative`
  - `non_functional`
  - `boundary`
  - `behavioral`
  - `functional`
- Export: copy to clipboard and download `.txt`
