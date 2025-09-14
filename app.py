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
    keyword = ["foodcourt", "restaurant", "fast food restaurants"]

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
                # Extract photo reference if available
                photo_reference = None
                if place.get("photos"):
                    photo_reference = place["photos"][0].get("photo_reference")

                # Construct photo URL
                photo_url = (
                    f"https://maps.googleapis.com/maps/api/place/photo?maxwidth=200&photoreference={photo_reference}&key={GOOGLE_API_KEY}"
                    if photo_reference else "https://via.placeholder.com/200x120?text=No+Image"
                )

                # Extract location
                loc = place.get("geometry", {}).get("location", {})
                lat = loc.get("lat")
                lng = loc.get("lng")
                maps_url = f"https://www.google.com/maps/search/?api=1&query={lat},{lng}" if lat and lng else ""

                places.append({
                    "name": place.get("name"),
                    "address": place.get("vicinity"),
                    "rating": place.get("rating", "N/A"),
                    "photo_url": photo_url,
                    "maps_url": maps_url  # send full maps URL to frontend
                })

        return jsonify({"places": places})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/gallery")
def gallery():
    return render_template("bolt/gallery.html") 


@app.route("/login")
def login():
    return render_template("bolt/login.html")


@app.route('/feedback')
def feedback():
    return render_template('bolt/feedback.html')


if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)