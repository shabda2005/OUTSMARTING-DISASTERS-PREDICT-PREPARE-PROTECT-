from flask import Flask, request, jsonify
import numpy as np
import pandas as pd
import joblib
from tensorflow.keras.models import load_model
from flask_cors import CORS
import os
from keras.losses import MeanSquaredError

app = Flask(_name_)
CORS(app)

# 📁 Define paths
model_dir = os.path.join(os.path.dirname(_file_), "model")
model_path = os.path.join(model_dir, "saved_model.h5")
scaler_path = os.path.join(model_dir, "input_scaler.pkl")
temp_scaler_path = os.path.join(model_dir, "temp_scaler.pkl")

# 🔄 Load model and scalers
print("🔄 Loading model and scalers...")
model = load_model(model_path, custom_objects={"mse": MeanSquaredError()})
scaler = joblib.load(scaler_path)
temp_scaler = joblib.load(temp_scaler_path)
print("✅ Model and scalers loaded.")

# 🌩 Event labels
event_labels = [
    "Heatwave", "Extreme Rainfall", "Hurricane", "SnowFall", "Flood",
    "Hailstorm", "Thunder", "Cold Wave", "Sandstorm", "Tsunami", "None"
]

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        print("📬 Raw received data:", data)

        lat = data.get("latitude")
        lon = data.get("longitude")
        weather_data = data.get("weather_data")

        if not weather_data or len(weather_data) != 10:
            return jsonify({"error": "weather_data must contain 10 timestamps"}), 400

        df = pd.DataFrame(weather_data)

        # ✅ Rename columns to match trained model
        # ✅ Rename columns to match trained model
        # ✅ Rename columns to match trained model
        df.rename(columns={
            "temp": "TAVG",
            "min": "TMIN",
            "max": "TMAX",
            "prcp": "PRCP"
        }, inplace=True)

        print("📊 Renamed DataFrame:\n", df.head())

        # ✅ Dynamically use the feature order that scaler expects
        expected_features = scaler.feature_names_in_
        print("📎 Scaler expected features:", expected_features)
        df = df[expected_features].dropna()

        if df.shape[0] != 10:
            return jsonify({"error": "Insufficient valid data after cleaning"}), 400

        # 📏 Scale and reshape
        scaled_data = scaler.transform(df)
        X_input = scaled_data.reshape(1, 10, len(expected_features))



        # 🔮 Predict
        event_pred, temp_pred = model.predict(X_input)
        event_idx = np.argmax(event_pred)
        predicted_event = event_labels[event_idx]

        try:
            predicted_temp = temp_scaler.inverse_transform(temp_pred)[0][0]
            predicted_temp = round(float(predicted_temp), 2)
        except Exception as e:
            print("⚠ Error in temperature inverse transform:", e)
            predicted_temp = None

        return jsonify({
            "event": predicted_event,
            "temperature": predicted_temp
        })

    except Exception as e:
        print("🔥 Exception during prediction:", e)
        return jsonify({"error": str(e)}), 500

if _name_ == "_main_":
    app.run(debug=True)