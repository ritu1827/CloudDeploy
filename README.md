# CloudDeploy 🚀

**A Cloud Deployment Management Platform**

CloudDeploy is a Flask-based web application designed to manage deployment requests, track deployment history, monitor application health, and package applications using Docker.

## Features

- Dashboard with deployment statistics
- Create deployment requests
- Deployment history and status tracking
- Application health monitoring
- REST API endpoints
- Automated testing with Pytest
- Docker containerization
- AWS deployment configuration (planned)

## Technology Stack

- Python
- Flask
- HTML, CSS, JavaScript
- Docker
- Gunicorn
- Pytest
- AWS (planned integration)

## Project Structure

```text
CloudDeploy/
├── app/
│   ├── routes.py
│   ├── services.py
│   ├── templates/
│   └── static/
├── logs/
├── tests/
│   └── test_app.py
├── .env.example
├── .gitignore
├── Dockerfile
├── requirements.txt
└── run.py
```

## Run Locally

1. Clone the repository.
2. Create and activate a virtual environment.
3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Start the application:

```bash
python run.py
```

5. Open `http://127.0.0.1:5001` in your browser.

## Run Tests

```bash
python -m pytest -v
```

## Run with Docker

Build the image:

```bash
docker build -t clouddeploy:latest .
```

Start the container:

```bash
docker run -d -p 5001:5001 --name clouddeploy-app clouddeploy:latest
```

Open `http://localhost:5001`.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Dashboard |
| GET | `/health` | Application health |
| GET | `/api/stats` | Deployment statistics |
| GET | `/api/deployments` | Deployment history |
| POST | `/api/deployments` | Create deployment request |
| GET | `/deployments` | Deployment history page |
| GET | `/deployments/new` | New deployment page |

## Current Project Status

- Flask application: Implemented
- Dashboard and APIs: Implemented
- Automated tests: 5 tests passing
- Docker image: Built successfully
- Docker container: Running successfully
- AWS infrastructure deployment: Not yet implemented

**Note:** Deployment requests currently create local PENDING records. They do not provision or deploy resources on AWS yet.

## Author

CloudDeploy — Cloud Computing Portfolio Project