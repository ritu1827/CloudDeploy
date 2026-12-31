
from flask import Blueprint, jsonify, render_template, request

from .services import (
    get_application_health,
    get_deployment_history,
    get_deployment_stats,
    save_deployment
)

main = Blueprint("main", __name__)


# Main Dashboard
@main.route("/")
def dashboard():
    return render_template("dashboard.html")


# New Deployment Page
@main.route("/deployments/new")
def new_deployment():
    return render_template("new_deployment.html")


# Application Health API
@main.route("/health")
def health():
    return jsonify(get_application_health()), 200


# Deployment Statistics API
@main.route("/api/stats")
def deployment_stats():
    return jsonify(get_deployment_stats()), 200


# Deployment History API
@main.route("/api/deployments")
def deployment_history():
    history = get_deployment_history()

    return jsonify({
        "total": len(history),
        "deployments": history
    }), 200


# Create Deployment Request API
@main.route("/api/deployments", methods=["POST"])
def create_deployment():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Invalid JSON request."
        }), 400

    try:
        record = save_deployment(
            status="PENDING",
            environment=data.get("environment", "development"),
            version=data.get("version", "1.0.0"),
            message="Deployment request created successfully.",
            application_name=data.get("application_name", "CloudDeploy"),
            instance_type=data.get("instance_type", "t3.micro"),
            region=data.get("region", "ap-southeast-2"),
            strategy=data.get("strategy", "rolling")
        )

        return jsonify({
            "success": True,
            "message": "Deployment request created successfully.",
            "deployment": record
        }), 201

    except ValueError as error:
        return jsonify({
            "success": False,
            "message": str(error)
        }), 400
# Deployments Page
@main.route("/deployments")
def deployments():
    stats = get_deployment_stats()
    history = get_deployment_history()

    return render_template(
        "deployments.html",
        stats=stats,
        deployments=history
    ) 