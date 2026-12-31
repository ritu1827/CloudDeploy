

import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "logs"
HISTORY_FILE = DATA_DIR / "deployment_history.json"


def ensure_storage():
    """Create deployment history storage if missing."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    if not HISTORY_FILE.exists():
        HISTORY_FILE.write_text("[]", encoding="utf-8")


def get_deployment_history():
    """Return saved deployment records."""
    ensure_storage()

    try:
        with HISTORY_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
            return data if isinstance(data, list) else []
    except (json.JSONDecodeError, OSError):
        return []


def save_deployment(
    status,
    environment="development",
    version="1.0.0",
    message="",
    application_name="CloudDeploy",
    instance_type="t3.micro",
    region="ap-southeast-2",
    strategy="rolling"
):
    """Validate and save a deployment record."""

    allowed_statuses = {"SUCCESS", "FAILED", "PENDING"}
    allowed_environments = {"development", "staging", "production"}
    allowed_instances = {"t3.micro", "t3.small", "t3.medium"}
    allowed_regions = {"ap-southeast-2"}
    allowed_strategies = {"rolling", "recreate"}

    status = str(status).upper()
    environment = str(environment).lower()
    version = str(version).strip()
    application_name = str(application_name).strip()
    instance_type = str(instance_type)
    region = str(region)
    strategy = str(strategy)

    if status not in allowed_statuses:
        raise ValueError("Invalid deployment status")

    if environment not in allowed_environments:
        raise ValueError("Invalid environment")

    if not application_name or len(application_name) > 50:
        raise ValueError("Invalid application name")

    if not re.fullmatch(r"[A-Za-z0-9._-]{1,30}", version):
        raise ValueError("Invalid application version")

    if instance_type not in allowed_instances:
        raise ValueError("Invalid EC2 instance type")

    if region not in allowed_regions:
        raise ValueError("Invalid AWS region")

    if strategy not in allowed_strategies:
        raise ValueError("Invalid deployment strategy")

    history = get_deployment_history()

    next_id = max(
        (item.get("id", 0) for item in history
         if isinstance(item.get("id"), int)),
        default=0
    ) + 1

    record = {
        "id": next_id,
        "application_name": application_name,
        "status": status,
        "environment": environment,
        "version": version,
        "instance_type": instance_type,
        "region": region,
        "strategy": strategy,
        "message": message,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

    history.insert(0, record)

    ensure_storage()

    with HISTORY_FILE.open("w", encoding="utf-8") as file:
        json.dump(history, file, indent=4)

    return record


def get_deployment_stats():
    """Calculate deployment statistics."""

    history = get_deployment_history()

    total = len(history)

    successful = sum(
        item.get("status") == "SUCCESS" for item in history
    )

    failed = sum(
        item.get("status") == "FAILED" for item in history
    )

    pending = sum(
        item.get("status") == "PENDING" for item in history
    )

    return {
        "total_deployments": total,
        "successful_builds": successful,
        "failed_builds": failed,
        "pending_builds": pending
    }


def get_application_health():
    """Return local application health information."""

    return {
        "status": "healthy",
        "application": "CloudDeploy",
        "version": "1.0.0",
        "environment": os.getenv(
            "APP_ENV", "development"
        ),
        "checked_at": datetime.now(timezone.utc).isoformat()
    }
