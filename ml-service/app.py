from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/", methods=["GET"])
def home():
    return "SmartSpend ML Service is running"

@app.route("/ml/waste-alerts", methods=["GET"])
def waste_alerts():
    alerts = [
        {
            "alertType": "Unusual Spending Spike",
            "message": "Your shopping expenses increased compared to your normal spending pattern.",
            "severity": "High"
        },
        {
            "alertType": "High Recurring Expense Risk",
            "message": "Your recurring subscription cost is higher than expected.",
            "severity": "Medium"
        }
    ]

    return jsonify(alerts)

if __name__ == "__main__":
    app.run(port=5000, debug=True)