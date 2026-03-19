from flask import Flask, render_template, request, redirect, url_for, flash
from data.content import portfolio_data

app = Flask(__name__)
app.secret_key = "change-this-secret-key"

@app.route("/", methods=["GET", "POST"])
def home():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        email = request.form.get("email", "").strip()
        message = request.form.get("message", "").strip()

        if not name or not email or not message:
            flash("Please fill in all contact form fields.", "error")
            return redirect(url_for("home"))

        # Placeholder for future email/database logic
        flash("Message sent successfully. You can connect real email sending later.", "success")
        return redirect(url_for("home"))

    return render_template("index.html", data=portfolio_data)

if __name__ == "__main__":
    app.run(debug=True)