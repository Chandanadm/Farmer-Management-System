from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/check-land", methods=["POST"])
def check_land():
    data = request.get_json()
    survey = data.get("surveyNumber")

    if survey and int(survey) % 2 == 0:
        land = "Wet Land"
    else:
        land = "Dry Land"

    return jsonify({"landType": land})

if __name__ == "__main__":
    app.run(port=5001)
