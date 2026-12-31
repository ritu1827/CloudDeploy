
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("deployment-search");
    const statusFilter = document.getElementById("status-filter");
    const tableBody = document.getElementById("deployment-table-body");

    if (!searchInput || !statusFilter || !tableBody) {
        return;
    }

    const rows = Array.from(tableBody.querySelectorAll("tr")).filter(
        row => row.querySelector(".deployment-status")
    );

    function filterDeployments() {
        const searchValue = searchInput.value.trim().toLowerCase();
        const selectedStatus = statusFilter.value.toLowerCase();

        let visibleCount = 0;

        rows.forEach(row => {
            const rowText = row.textContent.toLowerCase();
            const statusElement = row.querySelector(".deployment-status");
            const rowStatus = statusElement
                ? statusElement.textContent.trim().toLowerCase()
                : "";

            const matchesSearch = rowText.includes(searchValue);
            const matchesStatus =
                selectedStatus === "all" || rowStatus === selectedStatus;

            const shouldShow = matchesSearch && matchesStatus;

            row.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            }
        });

        const emptyRow = tableBody.querySelector(".filter-empty-row");

        if (emptyRow) {
            emptyRow.remove();
        }

        if (visibleCount === 0) {
            const newRow = document.createElement("tr");
            newRow.className = "filter-empty-row";

            const cell = document.createElement("td");
            cell.colSpan = 7;
            cell.className = "history-empty-state";
            cell.textContent = "No matching deployments found.";

            newRow.appendChild(cell);
            tableBody.appendChild(newRow);
        }
    }

    searchInput.addEventListener("input", filterDeployments);
    statusFilter.addEventListener("change", filterDeployments);
});
