(function () {
  const cfg = window.FRAUDSHIELD_PREDICT;
  if (!cfg) return;

  const form = document.getElementById("predictForm");
  const makeEl = document.getElementById("auto_make");
  const modelEl = document.getElementById("auto_model");
  const predictBtn = document.getElementById("predictBtn");
  const errBox = document.getElementById("predictError");
  const placeholder = document.getElementById("resultPlaceholder");
  const resultPanel = document.getElementById("resultPanel");

  function populateModels(make, preferredModel) {
    const models = cfg.makeToModels[make] || [];
    modelEl.innerHTML = "";
    models.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      if (preferredModel && m === preferredModel) {
        opt.selected = true;
      }
      modelEl.appendChild(opt);
    });
  }

  // Initialize models dropdown on load
  populateModels(makeEl.value, cfg.defaults.auto_model);
  makeEl.addEventListener("change", () => populateModels(makeEl.value));

  function applyClaimToForm(claim) {
    Object.keys(claim).forEach((key) => {
      const el = document.getElementById(key);
      if (!el || key === "auto_model") return;
      el.value = claim[key];
    });
    if (claim.auto_make) {
      populateModels(claim.auto_make, claim.auto_model);
    }
  }

  const highBtn = document.getElementById("loadHighRiskBtn");
  const lowBtn = document.getElementById("loadLowRiskBtn");
  const resetBtn = document.getElementById("resetFormBtn");

  if (highBtn && cfg.sampleClaims.high_risk) {
    highBtn.addEventListener("click", () => {
      applyClaimToForm(cfg.sampleClaims.high_risk);
      submitPrediction();
    });
  }

  if (lowBtn && cfg.sampleClaims.low_risk) {
    lowBtn.addEventListener("click", () => {
      applyClaimToForm(cfg.sampleClaims.low_risk);
      submitPrediction();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      applyClaimToForm(cfg.defaults);
      errBox.style.display = "none";
    });
  }

  async function submitPrediction() {
    errBox.style.display = "none";
    predictBtn.disabled = true;
    predictBtn.textContent = "Running Random Forest Model...";

    const formData = new FormData(form);
    const payload = {};
    formData.forEach((value, key) => {
      payload[key] = value;
    });

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Prediction request failed.");
      }

      placeholder.style.display = "none";
      resultPanel.style.display = "block";

      const resultBox = document.getElementById("resultBox");
      const resLabel = document.getElementById("resLabel");
      const resTier = document.getElementById("resTier");
      const resProb = document.getElementById("resFraudProb");
      const resBar = document.getElementById("resProbBar");
      const resSummary = document.getElementById("resSummary");
      const resFactors = document.getElementById("resFactors");

      resultBox.classList.remove("fraud", "genuine");
      resultBox.classList.add(data.is_fraud ? "fraud" : "genuine");

      resLabel.textContent = data.prediction;
      resLabel.style.color = data.is_fraud ? "var(--rose)" : "var(--emerald)";

      resTier.textContent = data.risk_tier;
      resTier.className = "kpi-pill " + (data.is_fraud ? "pill-rose" : "pill-emerald");

      resProb.textContent = data.fraud_probability + "%";
      resProb.style.color = data.is_fraud ? "var(--rose)" : "var(--emerald)";

      resBar.style.width = Math.min(100, Math.max(2, data.fraud_probability)) + "%";
      resBar.style.background = data.is_fraud
        ? "linear-gradient(90deg, #f59e0b, #f43f5e)"
        : "linear-gradient(90deg, #10b981, #22d3ee)";

      resSummary.textContent = data.summary;

      resFactors.innerHTML = "";
      (data.factors || []).forEach((f) => {
        const div = document.createElement("div");
        div.className = "factor-item " + (f.tone || "neutral");
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:3px;">
            <strong style="font-size:13px; color:var(--text-primary);">${f.title}</strong>
            <span style="font-size:11px; color:var(--cyan); font-weight:600;">${f.signal}</span>
          </div>
          <div style="font-size:12px; color:var(--text-secondary);">${f.detail}</div>
        `;
        resFactors.appendChild(div);
      });
    } catch (err) {
      errBox.textContent = err.message;
      errBox.style.display = "block";
    } finally {
      predictBtn.disabled = false;
      predictBtn.textContent = "Predict Fraud";
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submitPrediction();
  });
})();
