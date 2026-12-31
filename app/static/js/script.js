
"use strict";

/**
 * CloudDeploy - Dashboard Controller
 * Connects dashboard UI with Flask backend APIs.
 */

document.addEventListener("DOMContentLoaded", () => {

    const API = {
        stats: "/api/stats",
        deployments: "/api/deployments",
        health: "/health"
    };

    const elements = {
        total: document.getElementById("total-deployments"),
        successful: document.getElementById("successful-builds"),
        failed: document.getElementById("failed-builds"),
        applicationStatus: document.getElementById("application-status")
    };

    /**
     * Fetch JSON safely from backend.
     */
    async function fetchData(url) {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            },
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        return response.json();
    }

    /**
     * Update deployment statistics.
     */
    async function loadStatistics() {
        try {
            const data = await fetchData(API.stats);

            if (elements.total) {
                elements.total.textContent =
                    data.total_deployments ?? 0;
            }

            if (elements.successful) {
                elements.successful.textContent =
                    data.successful_builds ?? 0;
            }

            if (elements.failed) {
                elements.failed.textContent =
                    data.failed_builds ?? 0;
            }

        } catch (error) {
            console.error("Statistics loading failed:", error);
        }
    }

    /**
     * Update application health.
     */
    async function loadHealth() {
        try {
            const data = await fetchData(API.health);

            if (elements.applicationStatus) {
                elements.applicationStatus.textContent =
                    data.status === "healthy" ? "Healthy" : "Unhealthy";
            }

        } catch (error) {
            if (elements.applicationStatus) {
                elements.applicationStatus.textContent = "Unavailable";
            }

            console.error("Health check failed:", error);
        }
    }

    /**
     * Display deployment history safely.
     */
    async function loadDeployments() {
        try {
            const data = await fetchData(API.deployments);

            const tbody = document.querySelector(".table-card tbody");

            if (!tbody) return;

            tbody.replaceChildren();

            if (!Array.isArray(data.deployments) ||
                data.deployments.length === 0) {

                const row = document.createElement("tr");
                const cell = document.createElement("td");

                cell.colSpan = 4;
                cell.className = "empty-state";
                cell.textContent = "No deployments yet. Your deployment history will appear here.";

                row.appendChild(cell);
                tbody.appendChild(row);

                return;
            }

            data.deployments.forEach((deployment) => {

                const row = document.createElement("tr");

                const values = [
                    `#${deployment.id ?? "N/A"}`,
                    deployment.environment ?? "Unknown",
                    deployment.version ?? "N/A",
                    deployment.status ?? "UNKNOWN"
                ];

                values.forEach((value, index) => {
                    const cell = document.createElement("td");
                    cell.textContent = String(value);

                    if (index === 3) {
                        cell.className = "deployment-status";
                    }

                    row.appendChild(cell);
                });

                tbody.appendChild(row);
            });

        } catch (error) {
            console.error("Deployment history loading failed:", error);
        }
    }

    /**
     * Refresh all dashboard data.
     */
    async function refreshDashboard() {
        await Promise.allSettled([
            loadStatistics(),
            loadHealth(),
            loadDeployments()
        ]);
    }

    // Initial dashboard load.
    refreshDashboard();

    // Automatically refresh data every 30 seconds.
    setInterval(refreshDashboard, 30000);

});
