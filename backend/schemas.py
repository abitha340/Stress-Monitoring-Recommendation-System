from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    full_name: str
    age: int
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str

class AssessmentCreate(BaseModel):
    user_id: int

    sleep_duration: float
    work_duration: float

    mood_level: str

    screen_time: float

    physical_activity_type: str
    physical_activity_duration: float

    heart_rate: int
    spo2: int

class AssessmentResponse(BaseModel):
    stress_score: int
    stress_level: str
    recommendations: list[str]

# this is for dashboard for to retrieve last assessment date

class DashboardResponse(BaseModel):
    stress_score: int
    stress_level: str

    sleep_duration: float
    work_duration: float

    mood_level: str

    screen_time: float

    physical_activity_type: str
    physical_activity_duration: float

    heart_rate: int
    spo2: int

    recommendation: str

class Config:
    from_attributes = True 