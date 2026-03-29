export function createStatsPanel() {
  const el = document.createElement("div");
  el.className = "stats-panel";

  const totalEl = document.createElement("div");
  const filteredEl = document.createElement("div");
  const renderEl = document.createElement("div");

  el.append(totalEl, filteredEl, renderEl);

  function render({ total = 0, filtered = 0, renderTime = 0 }) {
    totalEl.textContent = `Total: ${total}`;
    filteredEl.textContent = `Filtered: ${filtered}`;
    renderEl.textContent = `Render: ${renderTime.toFixed(2)} ms`;
  }

  el.update = render;

  return el;
}
