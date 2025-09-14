from flask import Flask, render_template, request, redirect, url_for, flash
import os

app = Flask(__name__)
app.secret_key = "replace_with_secure_key"

# Routes for pages
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/gallery")
def gallery():
    return render_template("gallery.html")

@app.route("/discover")
def discover():
    return render_template("pop.html")

@app.route("/feedback", methods=["GET", "POST"])
def feedback():
    if request.method == "POST":
        feedback_text = request.form.get("feedback")
        if feedback_text:
            with open("uploads/feedback.txt", "a", encoding="utf-8") as f:
                f.write(feedback_text + "\n")
            flash("Thank you for your feedback!", "success")
            return redirect(url_for("feedback"))
    return render_template("feedback.html")

if __name__ == "__main__":
    app.run(debug=True)