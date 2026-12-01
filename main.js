// Global FraudShield UI Controller (Sidebar & Presentation Mode)
(function () {
  const STORAGE_KEY = "fraudshield_presentation_mode";
  const toggleBtn = document.getElementById("presentationToggle");
  const closeBtn = document.getElementById("presentationCloseBtn");
  const labelEl = document.getElementById("presentationLabel");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const sidebar = document.getElementById("sidebar");

  function applyPresentationState(enabled) {
    document.body.classList.toggle("presentation-on", enabled);
    if (toggleBtn) {
      toggleBtn.classList.toggle("active", enabled);
    }
    if (labelEl) {
      labelEl.textContent = enabled ? "Presentation Mode: ON" : "Presentation Mode: OFF";
    }
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
  }

  let initial = false;
  try {
    initial = localStorage.getItem(STORAGE_KEY) === "1";
  } catch (_) {
    initial = false;
  }
  applyPresentationState(initial);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = !document.body.classList.contains("presentation-on");
      applyPresentationState(next);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => applyPresentationState(false));
  }

  if (mobileBtn && sidebar) {
    mobileBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        !mobileBtn.contains(e.target)
      ) {
        sidebar.classList.remove("open");
      }
    });
  }

  // Configure sensible Chart.js defaults for dark navy theme
  if (window.Chart) {
    Chart.defaults.color = "#b6c5dc";
    Chart.defaults.borderColor = "rgba(148, 163, 184, 0.14)";
    Chart.defaults.font.family = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  }
})();
