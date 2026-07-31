from fastapi import HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import desc
from datetime import datetime, timedelta

import models
import schemas
from stress_calculator import calculate_stress


def create_user(db: Session, user: schemas.UserCreate):
    existing_user = (
        db.query(models.User).filter(models.User.email == user.email).first()
    )
    if existing_user:
        return {"message": "Email already registered."}

    new_user = models.User(
        full_name=user.full_name,
        age=user.age,
        email=user.email,
        password=user.password,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"message": "Registration Successful!", "user": new_user}


def login_user(db: Session, email: str, password: str):
    user = db.query(models.User).filter(models.User.email == email).first()

    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    if user.password != password:
        raise HTTPException(status_code=401, detail="Incorrect password")

    return {
        "message": "Login Successful",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
        },
    }


def create_assessment(db: Session, assessment):
    # Calculate stress
    result = calculate_stress(assessment)

    # Save assessment
    new_assessment = models.Assessment(
        user_id=assessment.user_id,
        sleep_duration=assessment.sleep_duration,
        work_duration=assessment.work_duration,
        mood_level=assessment.mood_level,
        screen_time=assessment.screen_time,
        physical_activity_type=assessment.physical_activity_type,
        physical_activity_duration=assessment.physical_activity_duration,
        heart_rate=assessment.heart_rate,
        spo2=assessment.spo2,
        stress_score=result["stress_score"],
        stress_level=result["stress_level"],
        recommendation="\n".join(result["recommendations"]),
    )
    db.add(new_assessment)
    db.commit()
    db.refresh(new_assessment)

    return {
        "stress_score": result["stress_score"],
        "stress_level": result["stress_level"],
        "recommendations": result["recommendations"],
    }
def get_dashboard(db: Session, user_id: int):

    latest = (
        db.query(models.Assessment)
        .filter(models.Assessment.user_id == user_id)
        .order_by(desc(models.Assessment.id))
        .first()
    )

    if latest is None:
        return {
            "message": "No assessment found."
        }

    return latest


def get_history(db: Session, user_id: int):

    history = (
        db.query(models.Assessment)
        .filter(models.Assessment.user_id == user_id)
        .order_by(desc(models.Assessment.id))
        .all()
    )

    return history

def get_recommendation(db: Session, assessment_id: int):

    assessment = (
        db.query(models.Assessment)
        .filter(models.Assessment.id == assessment_id)
        .first()
    )

    if assessment is None:
        raise HTTPException(
            status_code=404,
            detail="Assessment not found"
        )

    return {
        "recommendation": assessment.recommendation
    }
def get_history_analysis(db: Session, user_id: int, range_type: str):

    query = db.query(models.Assessment).filter(
        models.Assessment.user_id == user_id
    )

    today = datetime.utcnow()

    if range_type == "today":
        start = today.replace(hour=0, minute=0, second=0, microsecond=0)

    elif range_type == "week":
        start = today - timedelta(days=7)

    elif range_type == "month":
        start = today - timedelta(days=30)

    else:
        start = None

    if start:
        query = query.filter(models.Assessment.created_at >= start)

    assessments = (
        query
        .order_by(models.Assessment.created_at)
        .all()
    )

    labels = []
    stress_scores = []
    stress_levels = []
    sleep = []
    work = []

    for item in assessments:

        labels.append(
            item.created_at.strftime("%d-%b")
        )

        stress_scores.append(item.stress_score)

        stress_levels.append(item.stress_level)

        sleep.append(item.sleep_duration)

        work.append(item.work_duration)

    return {
        "labels": labels,
        "stress_scores": stress_scores,
        "stress_levels": stress_levels,
        "sleep": sleep,
        "work": work
    }

def get_profile(db: Session, user_id: int):

    user = (
        db.query(models.User)
        .filter(models.User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return user