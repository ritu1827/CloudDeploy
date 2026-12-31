
document.addEventListener("DOMContentLoaded", function () {

    // Form Elements
    const appName = document.getElementById("application-name");
    const version = document.getElementById("application-version");
    const environment = document.getElementById("environment");
    const instance = document.getElementById("instance-type");
    const region = document.getElementById("region");

    const deployButton = document.getElementById("deploy-submit");
    const messageBox = document.getElementById("deployment-message");

    // Summary Elements
    const summaryApp = document.getElementById("summary-app");
    const summaryVersion = document.getElementById("summary-version");
    const summaryEnvironment = document.getElementById("summary-environment");
    const summaryInstance = document.getElementById("summary-instance");
    const summaryRegion = document.getElementById("summary-region");

    // Update Live Summary
    function updateSummary() {

        summaryApp.textContent = appName.value || "Not specified";
        summaryVersion.textContent = version.value || "Not specified";

        summaryEnvironment.textContent =
            environment.options[environment.selectedIndex].text;

        summaryInstance.textContent = instance.value;

        summaryRegion.textContent =
            region.options[region.selectedIndex].text
                .replace("Asia Pacific (", "")
                .replace("US East (", "")
                .replace("Europe (", "")
                .replace(")", "");
    }

    [appName, version, environment, instance, region]
        .forEach(function (element) {
            element.addEventListener("input", updateSummary);
            element.addEventListener("change", updateSummary);
        });

    updateSummary();

    // Deployment Strategy Selection
    const strategies = document.querySelectorAll(".strategy-option");

    strategies.forEach(function (strategy) {

        strategy.addEventListener("click", function () {

            strategies.forEach(function (item) {
                item.classList.remove("selected");
            });

            strategy.classList.add("selected");

        });

    });

    // Display Messages
    function showMessage(message, type) {

        messageBox.textContent = message;
        messageBox.className = "deployment-alert " + type;
    }

    // Create Deployment Request
    deployButton.addEventListener("click", async function () {

        if (!appName.value.trim()) {
            showMessage("Please enter an application name.", "error");
            appName.focus();
            return;
        }

        if (!version.checkValidity()) {
            showMessage("Please enter a valid application version.", "error");
            version.focus();
            return;
        }

        const selectedStrategy = document.querySelector(
            'input[name="strategy"]:checked'
        );

        if (!selectedStrategy) {
            showMessage("Please select a deployment strategy.", "error");
            return;
        }

        const deploymentData = {
            application_name: appName.value.trim(),
            version: version.value.trim(),
            environment: environment.value,
            instance_type: instance.value,
            region: region.value,
            strategy: selectedStrategy.value
        };

        deployButton.disabled = true;
        deployButton.textContent = "Creating Request...";

        showMessage("Submitting deployment request...", "info");

        try {

            const response = await fetch("/api/deployments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(deploymentData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Deployment request failed."
                );
            }

            showMessage(
                "Deployment request created successfully! Request ID: " +
                result.deployment.id,
                "success"
            );

        } catch (error) {

            showMessage(error.message, "error");

        } finally {

            deployButton.disabled = false;
            deployButton.innerHTML =
                '<i data-lucide="rocket"></i> Create Deployment Request';

            if (window.lucide) {
                lucide.createIcons();
            }

        }

    });

    // Initial Icon Rendering
    if (window.lucide) {
        lucide.createIcons();
    }

});
