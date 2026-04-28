# Sentient Classroom (SCMS++) Prototype

Hackathon-ready full-stack prototype with:
- `frontend`: React + Vite + Tailwind dashboard
- `backend`: FastAPI APIs for engagement, feedback, and prediction
- Blockchain flow simulated in UI for smooth demo

## Project Structure

```text
root/
  frontend/
  backend/
```

## Backend Setup (FastAPI)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs on `http://127.0.0.1:8000`.

## Frontend Setup (React + Tailwind)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://127.0.0.1:5173`.

## Demo Flow

1. Open dashboard
2. Click **Start Detection**
3. Click **Generate Feedback**
4. Click **Predict Performance**
5. Click **Store Feedback on Blockchain**

All modules support loading states and fallback mock behavior for a reliable demo.
