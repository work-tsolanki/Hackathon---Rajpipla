from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    # Use single forward slash
    return render_template(f"D:\\Desktop\\JG Hackathon\\bolt\\index.html")

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)