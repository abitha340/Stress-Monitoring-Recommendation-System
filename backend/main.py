from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

import models
import schemas
import crud

from database import engine, Base, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Stress Management System API!"
    }


@app.post("/register")
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    return crud.create_user(db, user)

@app.post("/login")
def login(user: schemas.UserLogin, db: Session = Depends(get_db)):
    return crud.login_user(db, user.email, user.password)

@app.post("/assessment")
def create_assessment(
    assessment: schemas.AssessmentCreate,
    db: Session = Depends(get_db)
):
    return crud.create_assessment(db, assessment)
@app.get("/dashboard/{user_id}")
def dashboard(
    user_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_dashboard(db, user_id)
@app.get("/history/{user_id}")
def history(
    user_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_history(db, user_id)
# this one for show recommmendation in history
@app.get("/recommendation/{assessment_id}")
def recommendation(
    assessment_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_recommendation(db, assessment_id)
@app.get("/history-analysis/{user_id}/{range_type}")
def history_analysis(
    user_id: int,
    range_type: str,
    db: Session = Depends(get_db)
):
    return crud.get_history_analysis(
        db,
        user_id,
        range_type
    )
@app.get("/profile/{user_id}")
def profile(
    user_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_profile(db, user_id)