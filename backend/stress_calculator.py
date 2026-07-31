def calculate_stress(data):

    score = 0
    recommendations = []

    # -----------------------------
    # Sleep Duration
    # -----------------------------
    if data.sleep_duration >= 8:
        score += 0
    elif data.sleep_duration >= 7:
        score += 5
    elif data.sleep_duration >= 6:
        score += 10
    elif data.sleep_duration >= 5:
        score += 15
    else:
        score += 20

    # -----------------------------
    # Work Duration
    # -----------------------------
    if data.work_duration <= 8:
        score += 0
    elif data.work_duration == 9:
        score += 5
    elif data.work_duration == 10:
        score += 10
    elif data.work_duration == 11:
        score += 15
    else:
        score += 20

    # -----------------------------
    # Mood
    # -----------------------------
    if data.mood_level == "happy":
        score += 0
    elif data.mood_level == "medium":
        score += 10
    else:
        score += 20

    # -----------------------------
    # Screen Time
    # -----------------------------
    if data.screen_time <= 2:
        score += 0
    elif data.screen_time <= 4:
        score += 5
    elif data.screen_time <= 6:
        score += 10
    elif data.screen_time <= 8:
        score += 15
    else:
        score += 20

    # -----------------------------
    # Physical Activity
    # -----------------------------
    if data.physical_activity_duration >= 60:
        score += 0
    elif data.physical_activity_duration >= 45:
        score += 5
    elif data.physical_activity_duration >= 30:
        score += 10
    elif data.physical_activity_duration >= 15:
        score += 15
    else:
        score += 20

    # -----------------------------
    # Heart Rate
    # -----------------------------
    if 60 <= data.heart_rate <= 80:
        score += 0
    elif data.heart_rate <= 90:
        score += 5
    elif data.heart_rate <= 100:
        score += 10
    elif data.heart_rate <= 110:
        score += 15
    else:
        score += 20

    # -----------------------------
    # SpO₂
    # -----------------------------
    if data.spo2 >= 97:
        score += 0
    elif data.spo2 >= 95:
        score += 5
    elif data.spo2 >= 93:
        score += 10
    elif data.spo2 >= 90:
        score += 15
    else:
        score += 20

    # -----------------------------
    # Stress Level
    # -----------------------------
    if score <= 35:
        level = "Low"
    elif score <= 70:
        level = "Moderate"
    elif score <= 105:
        level = "High"
    else:
        level = "Severe"

    # -----------------------------
    # General Recommendation
    # -----------------------------
    if level == "Low":
        recommendations.append(
            "Great! Your stress level is low. Continue maintaining your healthy lifestyle."
        )

    elif level == "Moderate":
        recommendations.append(
            "Your stress level is moderate. Take regular breaks and maintain a balanced daily routine."
        )

    elif level == "High":
        recommendations.append(
            "Your stress level is high. Focus on improving your sleep, reducing screen time, and practicing stress management techniques."
        )

    else:
        recommendations.append(
            "Your stress level is severe. Please prioritize your well-being and consider seeking medical advice if symptoms continue."
        )

    # -----------------------------
    # Personalized Recommendations
    # -----------------------------
    if data.sleep_duration < 6:
        recommendations.append(
            "Increase your sleep to at least 7–8 hours every night."
        )

    if data.work_duration > 10:
        recommendations.append(
            "Avoid excessive overtime and take short breaks every hour."
        )

    if data.screen_time > 7:
        recommendations.append(
            "Reduce screen time and follow the 20-20-20 rule."
        )

    if data.physical_activity_duration < 30:
        recommendations.append(
            "Aim for at least 30 minutes of physical activity daily."
        )

    if data.mood_level == "low":
        recommendations.append(
            "Practice mindfulness or spend time doing activities you enjoy."
        )

    if data.heart_rate > 100:
        recommendations.append(
            "Your resting heart rate is elevated. Practice relaxation techniques and consult a healthcare professional if it remains high."
        )

    if data.spo2 < 95:
        recommendations.append(
            "Your oxygen saturation is below the normal range. If it remains below 95% or you experience symptoms such as shortness of breath, seek medical advice."
        )

    return {
        "stress_score": score,
        "stress_level": level,
        "recommendations": recommendations
    }