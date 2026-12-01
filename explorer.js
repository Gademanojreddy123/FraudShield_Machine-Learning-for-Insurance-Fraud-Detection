(function () {
  const searchEl = document.getElementById("filterSearch");
  const fraudEl = document.getElementById("filterFraud");
  const stateEl = document.getElementById("filterState");
  const typeEl = document.getElementById("filterType");
  const sevEl = document.getElementById("filterSeverity");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  const tbody = document.getElementById("datasetTableBody");
  const badge = document.getElementById("explorerCountBadge");
  const pagSummary = document.getElementById("paginationSummary");

  let currentPage = 1;
  let totalPages = 1;
  let debounceTimer = null;

  async function fetchRecords() {
    const params = new URLSearchParams({
      search: searchEl.value.trim(),
      fraud_reported: fraudEl.value,
      policy_state: stateEl.value,
      incident_type: typeEl.value,
      incident_severity: sevEl.value,
      page: String(currentPage),
      per_page: "15",
    });

    try {
      const res = await fetch("/api/dataset?" + params.toString());
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load dataset.");

      totalPages = data.total_pages;
      currentPage = data.page;

      badge.textContent = `${data.total_filtered} Matching (${data.genuine_filtered} Genuine · ${data.fraud_filtered} Fraud)`;
      pagSummary.textContent = `Page ${data.page} of ${data.total_pages} · Showing ${data.rows.length} of ${data.total_filtered} records`;

      prevBtn.disabled = currentPage <= 1;
      nextBtn.disabled = currentPage >= totalPages;

      if (data.rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" style="text-align:center; padding: 24px; color: var(--text-muted);">No matching claims found for these filters.</td></tr>';
        return;
      }

      tbody.innerHTML = data.rows
        .map((r) => {
          const isFraud = r.fraud_reported === "Y";
          const statusBadge = isFraud
            ? '<span class="badge-fraud">Fraud (Y)</span>'
            : '<span class="badge-genuine">Genuine (N)</span>';
          return `
            <tr>
              <td style="color:var(--text-primary); font-weight:600;">#${r.policy_number}</td>
              <td>${r.age}</td>
              <td>${r.policy_state}</td>
              <td>$${Number(r.policy_deductable).toLocaleString()}</td>
              <td>$${Number(r.policy_annual_premium).toLocaleString()}</td>
              <td>${r.incident_type}</td>
              <td>${r.incident_severity}</td>
              <td>${r.number_of_vehicles_involved}</td>
              <td>${r.witnesses}</td>
              <td style="color:var(--cyan); font-weight:600;">$${Number(r.total_claim_amount).toLocaleString()}</td>
              <td>${r.auto_make} ${r.auto_model} (${r.auto_year})</td>
              <td>${statusBadge}</td>
            </tr>
          `;
        })
        .join("");
    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="12" style="text-align:center; padding: 24px; color: var(--rose);">${err.message}</td></tr>`;
    }
  }

  [fraudEl, stateEl, typeEl, sevEl].forEach((el) => {
    el.addEventListener("change", () => {
      currentPage = 1;
      fetchRecords();
    });
  });

  searchEl.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      currentPage = 1;
      fetchRecords();
    }, 220);
  });

  resetBtn.addEventListener("click", () => {
    searchEl.value = "";
    fraudEl.value = "all";
    stateEl.value = "all";
    typeEl.value = "all";
    sevEl.value = "all";
    currentPage = 1;
    fetchRecords();
  });

  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      fetchRecords();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage += 1;
      fetchRecords();
    }
  });

  fetchRecords();
})();
