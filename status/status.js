const resultUrl = "https://raw.githubusercontent.com/mrXoo/app-hub/refs/heads/status-data/status/results.json";
const rows = document.querySelectorAll(".endpoint");
const checked = document.querySelector("#checked");
const refresh = document.querySelector("#refresh");

async function loadResults() {
  refresh.disabled = true;
  try {
    const response = await fetch(resultUrl + "?t=" + Date.now(), { cache: "no-store" });
    if (!response.ok) throw new Error("Results unavailable");
    const snapshot = await response.json();
    const date = new Date(snapshot.checkedAt ?? NaN);
    const fresh = Number.isFinite(date.getTime()) && Date.now() - date.getTime() < 45 * 60 * 1000;
    for (const row of rows) {
      const result = snapshot.results[row.dataset.host];
      const badge = row.querySelector(".badge");
      const state = fresh && result ? result.state : "unknown";
      badge.dataset.state = state;
      badge.textContent = state[0].toUpperCase() + state.slice(1);
      row.querySelector(".detail").textContent = fresh && result ? result.detail : "";
    }
    checked.textContent = Number.isFinite(date.getTime())
      ? "Last check: " + date.toLocaleString() + (fresh ? "" : " (stale)")
      : "Waiting for the first check.";
  } catch {
    for (const row of rows) {
      const badge = row.querySelector(".badge");
      badge.dataset.state = "unknown";
      badge.textContent = "Unknown";
      row.querySelector(".detail").textContent = "";
    }
    checked.textContent = "Latest results unavailable.";
  } finally {
    refresh.disabled = false;
  }
}

refresh.addEventListener("click", loadResults);
loadResults();
setInterval(loadResults, 60 * 1000);
