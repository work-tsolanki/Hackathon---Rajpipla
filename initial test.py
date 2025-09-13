import requests
from dotenv import load_dotenv
import os

load_dotenv()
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
