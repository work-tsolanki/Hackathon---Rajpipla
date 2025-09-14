from flask import Flask, render_template, jsonify
import requests
from dotenv import load_dotenv
import os
import json

app = Flask(__name__)

@app.route("/")
def home():
    # Use single forward slash
    return render_template("bolt/index.html")

# ---------- Weather Endpoint ----------

@app.route("/weather")
def weather():
    city = "21.864146,73.509755"  # Lat,Long for Rajpipla
    API_KEY = os.getenv("WEATHER_API_KEY")  # Your WeatherAPI key
    BASE_URL = "http://api.weatherapi.com/v1"
    ENDPOINT = "/current.json"
    url = f"{BASE_URL}{ENDPOINT}?key={API_KEY}&q={city}"

    try:
        r = requests.get(url, timeout=5)
        r.raise_for_status()
        data = r.json()

        return jsonify({
            "city": data["location"]["name"],
            "temperature": round(data["current"]["temp_c"]),
            "icon": f"https:{data['current']['condition']['icon']}",  # Add https:
            "description": data["current"]["condition"]["text"]
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
    
# ---------- Google Places Endpoint ----------

@app.route("/places")
def google_places():
    GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
    latitude = 21.864146
    longitude = 73.509755
    radius = 1500  # in meters
    keyword = "foodcourt"

    url = (
        f"https://maps.googleapis.com/maps/api/place/nearbysearch/json"
        f"?location={latitude},{longitude}&radius={radius}&keyword={keyword}&key={GOOGLE_API_KEY}"
    )

    try:
        response = requests.get(url, timeout=5)
        response.raise_for_status()
        data = response.json()

        places = []
        if data.get("results"):
            for place in data["results"]:
                places.append({
                    "name": place.get("name"),
                    "address": place.get("vicinity"),
                    "rating": place.get("rating", "N/A")
                })
        return jsonify({"places": places})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)