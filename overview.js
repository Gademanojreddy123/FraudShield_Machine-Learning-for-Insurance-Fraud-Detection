(function () {
  const data = window.FRAUDSHIELD_OVERVIEW;
  if (!data || !window.Chart) return;

  const { charts, evaluations } = data;

  // Chart 1: Fraud vs Genuine Doughnut
  const ctx1 = document.getElementById("chartFraudGenuine");
  if (ctx1) {
    new Chart(ctx1, {
      type: "doughnut",
      data: {
        labels: charts.fraud_vs_genuine.labels,
        datasets: [
          {
            data: charts.fraud_vs_genuine.counts,
            backgroundColor: ["#10b981", "#f43f5e"],
            borderColor: "#0f1b38",
            borderWidth: 3,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { padding: 16, usePointStyle: true },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                const pct = ((ctx.parsed / total) * 100).toFixed(1);
                return ` ${ctx.label}: ${ctx.parsed} claims (${pct}%)`;
              },
            },
          },
        },
      },
    });
  }

  function makeGroupedBar(canvasId, items) {
    const el = document.getElementById(canvasId);
    if (!el) return null;
    return new Chart(el, {
      type: "bar",
      data: {
        labels: items.map((d) => d.label),
        datasets: [
          {
            label: "Genuine (N)",
            data: items.map((d) => d.genuine),
            backgroundColor: "rgba(34, 211, 238, 0.78)",
            borderRadius: 6,
          },
          {
            label: "Potentially Fraudulent (Y)",
            data: items.map((d) => d.fraud),
            backgroundColor: "rgba(244, 63, 94, 0.85)",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, ticks: { precision: 0 } },
        },
        plugins: {
          legend: { position: "bottom", labels: { usePointStyle: true } },
          tooltip: {
            callbacks: {
              afterBody: (tooltipItems) => {
                const idx = tooltipItems[0].dataIndex;
                const row = items[idx];
                return `Total: ${row.total} | Fraud Rate: ${row.fraud_rate}%`;
              },
            },
          },
        },
      },
    });
  }

  // Chart 2: Incident Type
  makeGroupedBar("chartIncidentType", charts.by_incident_type);

  // Chart 3: Incident Severity
  makeGroupedBar("chartIncidentSeverity", charts.by_incident_severity);

  // Chart 4: Policy State / Incident State / Auto Make with interactive tabs
  let chart4Instance = makeGroupedBar("chartDistribution", charts.by_policy_state);
  const chart4Title = document.getElementById("chart4Title");
  const chart4Desc = document.getElementById("chart4Desc");
  const tabMeta = {
    by_policy_state: {
      title: "Chart 4 – Claims by Policy State",
      desc: "Distribution of genuine and fraudulent claims across policy issuing states (OH, IL, IN).",
    },
    by_incident_state: {
      title: "Chart 4 – Claims by Incident State",
      desc: "Distribution of claims across the 7 states where incidents occurred.",
    },
    by_auto_make: {
      title: "Chart 4 – Claims by Vehicle Make",
      desc: "Claim volume and fraud distribution across all 14 vehicle manufacturers in the dataset.",
    },
  };

  document.querySelectorAll(".tab-btn[data-dist]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-dist");
      if (!charts[key]) return;
      document.querySelectorAll(".tab-btn[data-dist]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (chart4Instance) chart4Instance.destroy();
      chart4Instance = makeGroupedBar("chartDistribution", charts[key]);
      if (chart4Title && tabMeta[key]) chart4Title.textContent = tabMeta[key].title;
      if (chart4Desc && tabMeta[key]) chart4Desc.textContent = tabMeta[key].desc;
    });
  });

  // Chart 5: Model Performance (Accuracy, Precision, Recall, F1, ROC-AUC)
  const ctx5 = document.getElementById("chartModelPerf");
  if (ctx5) {
    const rf = evaluations["Random Forest (Tuned)"];
    const lr = evaluations["Logistic Regression"];
    const metricKeys = ["accuracy", "precision", "recall", "f1_score", "roc_auc"];
    const metricLabels = ["Accuracy", "Precision", "Recall", "F1-Score", "ROC-AUC"];

    new Chart(ctx5, {
      type: "bar",
      data: {
        labels: metricLabels,
        datasets: [
          {
            label: "Random Forest (Final Model)",
            data: metricKeys.map((k) => Number((rf[k] * 100).toFixed(1))),
            backgroundColor: "rgba(34, 211, 238, 0.85)",
            borderRadius: 6,
          },
          {
            label: "Logistic Regression (Baseline)",
            data: metricKeys.map((k) => Number((lr[k] * 100).toFixed(1))),
            backgroundColor: "rgba(99, 102, 241, 0.72)",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { callback: (v) => v + "%" },
          },
        },
        plugins: {
          legend: { position: "bottom", labels: { usePointStyle: true } },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}%`,
            },
          },
        },
      },
    });
  }
})();
