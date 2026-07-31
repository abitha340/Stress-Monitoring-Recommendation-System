from sqlalchemy import Column, Integer, String, ForeignKey, Float, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    sleep_duration = Column(Float)
    work_duration = Column(Float)

    mood_level = Column(String)

    screen_time = Column(Float)

    physical_activity_type = Column(String)
    physical_activity_duration = Column(Float)

    heart_rate = Column(Integer)
    spo2 = Column(Integer)

    stress_score = Column(Integer)
    stress_level = Column(String)

    recommendation = Column(String)

    # 👇 ADD THIS HERE
    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    user = relationship("User")