from flask import Flask, render_template, jsonify, request
import requests
from dotenv import load_dotenv
import os, pymysql, boto3
import json
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import text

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

@app.route("/ask_gemini", methods=["POST"])
def ask_gemini():

    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
    GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"
    data = request.get_json()
    question = data.get("question", "")

    # Build Gemini request payload
    payload = {
        "contents": [
            {"parts": [{"text": question}]}
        ]
    }
    headers = {
        "Content-Type": "application/json",
        "X-goog-api-key": GEMINI_API_KEY
    }

    try:
        r = requests.post(GEMINI_URL, headers=headers, data=json.dumps(payload))
        r.raise_for_status()
        result = r.json()

        # Extract the reply safely
        reply_text = (
            result.get("candidates", [{}])[0]
                  .get("content", {})
                  .get("parts", [{}])[0]
                  .get("text", "Sorry, I couldn’t understand the response.")
        )

    except Exception as e:
        print("Gemini error:", e)
        reply_text = "Sorry, there was an error contacting Gemini 😔."

    return jsonify({"reply": reply_text})

# ---------------- AWS S3 Config ----------------
s3 = boto3.client(
    "s3",
    aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
    aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
    region_name="us-east-1"  
)
BUCKET = "rajpipla-userfeedback"   


# ---------------- MySQL (Filess.io) Config ----------------
# Example connection string:
# mysql+pymysql://username:password@host:3306/databasename
app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL",
    "mysql+pymysql://username:password@db.filess.io:3306/feedbackdb"
)

pymysql.install_as_MySQLdb()

db = SQLAlchemy(app)

@app.teardown_appcontext
def shutdown_session(exception=None):
    db.session.remove()

# ---------------- Database Model ----------------
class Feedback(db.Model):
    __tablename__ = "feedback"

    id = db.Column(db.String(64), primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=False)
    image_url = db.Column(db.String(500))

# ---------------- API Routes ----------------

# Upload feedback
@app.route("/api/feedback", methods=["POST"])
def upload_feedback():
    title = request.form["title"]
    desc = request.form["description"]
    image = request.files.get("image")

    image_url = None
    if image:
        key = f"feedback/{uuid.uuid4()}_{image.filename}"
        s3.upload_fileobj(
            image,
            BUCKET,
            key,
            ExtraArgs={"ACL": "public-read"}  # makes file publicly accessible
        )
        image_url = f"https://{BUCKET}.s3.amazonaws.com/{key}"

    fb = Feedback(id=str(uuid.uuid4()), title=title, description=desc, image_url=image_url)
    db.session.add(fb)
    db.session.commit()

    return jsonify({
        "id": fb.id,
        "title": fb.title,
        "description": fb.description,
        "image_url": fb.image_url
    })

# Fetch all feedback
@app.route("/api/feedback/list", methods=["GET"])
def list_feedback():
    feedbacks = Feedback.query.all()
    return jsonify([
        {
            "id": f.id,
            "title": f.title,
            "description": f.description,
            "image_url": f.image_url
        } for f in feedbacks
    ])

# ---------------- Run ----------------
if __name__ == "__main__":
    with app.app_context():
        try:
            db.session.execute(text("""
                CREATE TABLE IF NOT EXISTS feedback (
                    id VARCHAR(64) PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    description TEXT NOT NULL,
                    image_url VARCHAR(500)
                )
            """))
            db.session.commit()
            print("✅ Feedback table ready")
        except Exception as e:
            print("❌ Database connection failed:", e)
            raise
    app.run(debug=True)