import requests
from dotenv import load_dotenv
import os
import json

load_dotenv()

def GooglePlaceAPITest():
    GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

    latitude = 21.864146
    longitude = 73.509755
    radius = 1500  # in meters
    keyword = "foodcourt"

    url = (
        f"https://maps.googleapis.com/maps/api/place/nearbysearch/json"
        f"?location={latitude},{longitude}&radius={radius}&keyword={keyword}&key={GOOGLE_API_KEY}"
    )

    response = requests.get(url)
    data = response.json()

    if data.get("results"):
        places = []
        for place in data["results"]:
            name = place.get("name")
            address = place.get("vicinity")
            rating = place.get("rating", "N/A")
            
            # Fetch photo reference if available
            photo_reference = None
            if place.get("photos"):
                photo_reference = place["photos"][0].get("photo_reference")
            
            # Construct Google Place photo URL if photo_reference exists
            photo_url = (
                f"https://maps.googleapis.com/maps/api/place/photo?maxwidth=200&photoreference={photo_reference}&key={GOOGLE_API_KEY}"
                if photo_reference else "https://via.placeholder.com/200x120?text=No+Image"
            )

            # Use the actual location to construct a Maps search URL
            loc = place.get("geometry", {}).get("location", {})
            maps_url = f"https://www.google.com/maps/search/?api=1&query={loc.get('lat')},{loc.get('lng')}" if loc else ""

            place_info = {
                "name": name,
                "address": address,
                "rating": rating,
                "photo_url": photo_url,
                "maps_url": maps_url
            }
            places.append(place_info)

            print(f"{name} | {address} | Rating: {rating} | Photo URL: {photo_url} | Maps URL: {maps_url}")
        
        return places
    else:
        print("No food courts found.")
        return []


def WeatherAPITest():

    WEATHER_API_KEY = os.getenv("WEATHER_API_KEY")

    # Replace with your WeatherAPI key
    API_KEY = WEATHER_API_KEY
    BASE_URL = "http://api.weatherapi.com/v1"
    ENDPOINT = "/current.json"  # For current weather

    # Example: city for which you want the weather
    city = "21.864146, 73.509755"

    # Build the full URL
    url = f"{BASE_URL}{ENDPOINT}?key={API_KEY}&q={city}"

    try:
        # Make the GET request
        response = requests.get(url)
        response.raise_for_status()  # Raise error for bad status codes

        # Parse JSON response
        data = response.json()

        # Extract some info
        location = data['location']['name']
        temp_c = data['current']['temp_c']
        condition = data['current']['condition']['text']

        print(f"Weather in {location}: {temp_c}°C, {condition}")

    except requests.exceptions.RequestException as e:
        print(f"Error fetching data: {e}")


def GeminiAPITest():

    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"
    headers = {
        "Content-Type": "application/json",
        "X-goog-api-key": GEMINI_API_KEY
    }
    data = {
        "contents": [
            {
                "parts": [
                    {"text": "I need help for Rajpipla Palace History"}
                ]
            }
        ]
    }

    response = requests.post(url, headers=headers, data=json.dumps(data))

    # Print the raw response
    print(response.status_code)
    print(response.text)

    # Optionally parse and print the model's reply
    if response.ok:
        result = response.json()
        # The reply text is usually found at:
        reply = result["candidates"][0]["content"]["parts"][0]["text"]
        print("Model reply:", reply)

GooglePlaceAPITest()
