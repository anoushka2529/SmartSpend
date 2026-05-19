from flask import Flask, request, jsonify
from flask_cors import CORS
from rapidfuzz import fuzz

app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def home():
    return "SmartSpend ML Service is running"

@app.route("/ml/analyze-waste", methods=["POST"])
def analyze_waste():
    data = request.get_json()

    expenses = data.get("expenses", [])
    subscriptions = data.get("subscriptions", [])
    monthly_budget = float(data.get("monthlyBudget", 0))

    alerts = []

    alerts.extend(detect_spending_spikes(expenses))
    alerts.extend(detect_duplicate_subscriptions(subscriptions))
    alerts.extend(detect_high_recurring_cost(subscriptions, monthly_budget))

    return jsonify(alerts)


def detect_spending_spikes(expenses):
    alerts = []

    category_totals = {}

    for expense in expenses:
        category = expense.get("category")
        amount = float(expense.get("amount", 0))

        if category not in category_totals:
            category_totals[category] = 0

        category_totals[category] += amount

    if len(category_totals) == 0:
        return alerts

    average_spending = sum(category_totals.values()) / len(category_totals)

    for category, total in category_totals.items():
        if total > average_spending * 2:
            alerts.append({
                "alertType": "Spending Spike",
                "message": f"Your {category} spending is much higher than your average category spending.",
                "severity": "High"
            })

    return alerts


def detect_duplicate_subscriptions(subscriptions):
    alerts = []

    for i in range(len(subscriptions)):
        for j in range(i + 1, len(subscriptions)):
            name1 = subscriptions[i].get("subscriptionName", "").lower()
            name2 = subscriptions[j].get("subscriptionName", "").lower()

            similarity = fuzz.partial_ratio(name1, name2)

            if similarity >= 75:
                alerts.append({
                    "alertType": "Duplicate Subscription Risk",
                    "message": f"{subscriptions[i].get('subscriptionName')} and {subscriptions[j].get('subscriptionName')} look similar. You may be paying for duplicate services.",
                    "severity": "High"
                })

    return alerts


def detect_high_recurring_cost(subscriptions, monthly_budget):
    alerts = []

    if monthly_budget <= 0:
        return alerts

    for subscription in subscriptions:
        cost = float(subscription.get("cost", 0))
        name = subscription.get("subscriptionName", "A subscription")

        percentage = (cost / monthly_budget) * 100

        if percentage >= 10:
            alerts.append({
                "alertType": "High Recurring Cost",
                "message": f"{name} costs ₹{cost}, which is {percentage:.1f}% of your monthly budget.",
                "severity": "Medium"
            })

    return alerts


if __name__ == "__main__":
    app.run(port=5000, debug=True)