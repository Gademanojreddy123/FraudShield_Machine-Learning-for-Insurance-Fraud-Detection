(function () {
  const modelsData = window.FRAUDSHIELD_MODEL;
  if (!modelsData || !window.Chart) return;

  // ROC Curve
  const rocCtx = document.getElementById("chartRocCurve");
  if (rocCtx && modelsData.roc_curves) {
    const rfPts = modelsData.roc_curves["Random Forest (Tuned)"] || [];
    const lrPts = modelsData.roc_curves["Logistic Regression"] || [];

    new Chart(rocCtx, {
      type: "line",
      data: {
        datasets: [
          {
            label: `Random Forest (Tuned) — AUC ${(modelsData.evaluations["Random Forest (Tuned)"].roc_auc * 100).toFixed(1)}%`,
            data: rfPts,
            borderColor: "#22d3ee",
            backgroundColor: "rgba(34, 211, 238, 0.14)",
            borderWidth: 2.8,
            pointRadius: 0,
            fill: true,
            tension: 0.2,
          },
          {
            label: `Logistic Regression — AUC ${(modelsData.evaluations["Logistic Regression"].roc_auc * 100).toFixed(1)}%`,
            data: lrPts,
            borderColor: "#818cf8",
            borderWidth: 2,
            borderDash: [5, 4],
            pointRadius: 0,
            fill: false,
            tension: 0.2,
          },
          {
            label: "Random Guess (AUC 50%)",
            data: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
            borderColor: "rgba(148, 163, 184, 0.45)",
            borderWidth: 1.3,
            borderDash: [3, 3],
            pointRadius: 0,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            type: "linear",
            min: 0,
            max: 1,
            title: { display: true, text: "False Positive Rate" },
          },
          y: {
            type: "linear",
            min: 0,
            max: 1,
            title: { display: true, text: "True Positive Rate (Recall)" },
          },
        },
        plugins: {
          legend: { position: "bottom", labels: { usePointStyle: true } },
        },
      },
    });
  }

  // Feature Importance Horizontal Bar
  const fiCtx = document.getElementById("chartFeatureImportance");
  if (fiCtx && modelsData.feature_importances) {
    const items = modelsData.feature_importances.slice(0, 12).reverse();
    new Chart(fiCtx, {
      type: "bar",
      data: {
        labels: items.map((d) => d.label),
        datasets: [
          {
            label: "Feature Importance",
            data: items.map((d) => Number((d.importance * 100).toFixed(2))),
            backgroundColor: "rgba(34, 211, 238, 0.82)",
            borderRadius: 5,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            beginAtZero: true,
            ticks: { callback: (v) => v + "%" },
          },
          y: {
            grid: { display: false },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` Importance: ${ctx.parsed.x}%`,
            },
          },
        },
      },
    });
  }
})();
