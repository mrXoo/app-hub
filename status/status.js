const resultUrl = "https://raw.githubusercontent.com/mrXoo/app-hub/refs/heads/status-data/status/results.json";
const rows = document.querySelectorAll(".endpoint");
const checked = document.querySelector("#checked");
const refresh = document.querySelector("#refresh");

let lastSnapshot;

function showResults(unavailable = false) {
  const date = new Date(lastSnapshot?.checkedAt ?? NaN);
  const validDate = Number.isFinite(date.getTime());
  const stale = unavailable || Date.now() - date.getTime() >= 45 * 60 * 1000;

  for (const row of rows) {
    const result = lastSnapshot?.results?.[row.dataset.host];
    const state = result?.state;
    const known = validDate && (state === "online" || state === "offline");
    const badge = row.querySelector(".badge");
    badge.dataset.state = known && !stale ? state : "unknown";
    badge.textContent = !known ? "Unknown" : stale ? "Last seen " + state
      : state === "online" ? "Online" : "Offline";
    row.querySelector(".detail").textContent = known ? result.detail ?? "" : "";
  }

  if (validDate) {
    const suffix = unavailable ? " (refresh unavailable)" : stale ? " (stale)" : "";
    checked.textContent = "Last check: " + date.toLocaleString() + suffix;
  } else {
    checked.textContent = unavailable ? "Latest results unavailable." : "Waiting for the first check.";
  }
}

async function loadResults() {
  if (refresh.disabled) return;
  refresh.disabled = true;
  try {
    const response = await fetch(resultUrl + "?t=" + Date.now(), { cache: "no-store" });
    if (!response.ok) throw new Error("Results unavailable");
    const snapshot = await response.json();
    if (!snapshot || typeof snapshot.results !== "object" || !snapshot.results) {
      throw new Error("Invalid results");
    }
    lastSnapshot = snapshot;
    showResults();
  } catch {
    showResults(true);
  } finally {
    refresh.disabled = false;
  }
}

refresh.addEventListener("click", loadResults);
loadResults();
setInterval(loadResults, 60 * 1000);
