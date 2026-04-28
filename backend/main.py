from random import randint
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


app = FastAPI(title="Sentient Classroom API", version="0.1.0")

# Hackathon-friendly CORS setup for local frontend-backend communication.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class FeedbackInput(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    score: int = Field(ge=0, le=100)


class PredictInput(BaseModel):
    score: int = Field(ge=0, le=100)
    marks: int = Field(ge=0, le=100)


@app.get("/")
def health_check():
    return {"status": "ok", "service": "Sentient Classroom API"}


@app.get("/engagement")
def get_engagement():
    score = randint(50, 100)
    status = "Attentive" if score >= 70 else "Distracted"
    return {"engagement_score": score, "status": status}


@app.post("/feedback")
def generate_feedback(payload: FeedbackInput):
    score = payload.score
    if score >= 85:
        note = "highly attentive and consistently focused"
        action = "push toward advanced problem-solving challenges"
    elif score >= 70:
        note = "attentive but has occasional focus dips"
        action = "improve consistency in complex problem-solving tasks"
    else:
        note = "showing low attention and frequent distraction"
        action = "benefit from short guided activities and close mentoring"

    message = (
        f"{payload.name} is {note}; they should {action}."
    )
    return {"feedback": message}


@app.post("/predict")
def predict_performance(payload: PredictInput):
    predicted_score = int(round((payload.score * 0.6) + (payload.marks * 0.4)))

    if payload.score < 65:
        risk_level = "High"
    elif payload.score < 80:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    return {"predicted_score": predicted_score, "risk_level": risk_level}
