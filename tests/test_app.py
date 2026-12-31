
import pytest

from app import create_app


@pytest.fixture
def client():
    app = create_app()
    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client


def test_dashboard(client):
    response = client.get("/")
    assert response.status_code == 200


def test_new_deployment_page(client):
    response = client.get("/deployments/new")
    assert response.status_code == 200


def test_health_api(client):
    response = client.get("/health")
    assert response.status_code == 200

    data = response.get_json()
    assert data["status"] == "healthy"


def test_stats_api(client):
    response = client.get("/api/stats")
    assert response.status_code == 200

    data = response.get_json()
    assert "total_deployments" in data
    assert "successful_builds" in data
    assert "failed_builds" in data


def test_deployment_history_api(client):
    response = client.get("/api/deployments")
    assert response.status_code == 200

    data = response.get_json()
    assert "deployments" in data
    assert "total" in data
