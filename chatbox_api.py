from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allows cross-origin requests from React frontend

# Simple rule-based disaster response logic
def get_response(user_input):
    user_input = user_input.lower()
    if "flood" in user_input:
        return "🌊 Move to higher ground and avoid flood waters."
    elif "earthquake" in user_input:
        return "🏠 Drop, cover, and hold on during an earthquake."
    elif "shelter" in user_input:
        return "🛖 Check the nearest shelter via the emergency portal."
    elif "fire" in user_input:
        return "🔥 Evacuate immediately and call emergency services."
    elif "storm" in user_input:
        return "🌪️ Stay indoors, away from windows."
    elif "hurricane" in user_input:
        return "🌀 During a hurricane, seek shelter in a strong building, ideally in a room without windows or in a basement. Avoid flood-prone areas and stay indoors until authorities give the all-clear. If evacuation is necessary, follow the designated routes and avoid driving through flooded roads."
    elif "snow" in user_input:
        return "❄️ stay warm and avoid travel if possible."
    elif "hailstorm" in user_input:
        return "🌨️ Stay indoors and avoid windows during a hailstorm."
    elif "first aid" in user_input:
        return "🩺 In case of injury, apply pressure to stop bleeding, and seek immediate medical help."
    elif "CPR" in user_input:
        return "❤️ If someone is unresponsive and not breathing, begin CPR and call for help."
    elif "burn" in user_input:
        return "🔥 For burns, cool the area with cold water and cover it with a clean, non-stick bandage."
    elif "fracture" in user_input:
        return "🦴 For fractures, immobilize the limb and avoid movement until medical help arrives."
    elif "poisoning" in user_input:
        return "☠️ If poisoning is suspected, call poison control immediately and try to identify the substance."
    elif "wound" in user_input:
        return "🩹 Clean the wound with water and apply a sterile bandage to prevent infection."
    elif "choking" in user_input:
        return "❗ If someone is choking, perform the Heimlich maneuver and call for emergency help."
    elif "NGO" in user_input:
        return "🤝 Reach out to local NGOs for assistance, especially during a crisis, for food, shelter, and medical aid."
    elif "volunteer" in user_input:
        return "🙋‍♀️ If you'd like to help, consider volunteering with an NGO that provides disaster relief and recovery."
    elif "donate" in user_input:
        return "💖 You can donate to NGOs to help them provide emergency supplies to those affected by disasters."
    elif "food distribution" in user_input:
        return "🍞 NGOs often organize food distribution during emergencies. Find your nearest distribution point for assistance."
    elif "medical help" in user_input:
        return "💉 For urgent medical help, contact the nearest hospital or NGO providing emergency healthcare services."
    elif "shelter NGO" in user_input:
        return "🏠 Find a nearby shelter organized by NGOs offering safe housing during a disaster."
    elif "water distribution" in user_input:
        return "💧 NGOs often provide clean water during emergencies. Find the nearest distribution point."
    elif "emergency contacts" in user_input:
        return (
        " Here are some emergency contact numbers for disaster situations in India:\n"
        " Police: 100\n"
        "Ambulance: 102\n"
        "Fire Department: 101\n"
        "National Disaster Response Force (NDRF): 112\n"
        "Drinking Water Issues: 1916\n"
        "For Natural Disasters (Floods, Earthquakes, etc.): 112 (National Emergency Number)\n"
        "Hospitals & Health Services: Search for nearby hospitals or dial local health helpline numbers.\n"
        "Shelter & Relief: Contact local NGOs or government emergency helplines for shelter and relief services."
    )
    else:
        return "I'm here to help. Ask me about floods, earthquakes, shelters, or storms."

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message", "")
    reply = get_response(message)
    return jsonify({"response": reply})

if __name__ == "__main__":
    app.run(port=5001)
