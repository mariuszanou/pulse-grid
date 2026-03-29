import VirtualList from "../core/VirtualList.js";
import { generateDataset } from "../utils/dataGenerator.js";
import { processData } from "../utils/dataProcessor.js";
import { createControls } from "../ui/components/SearchBar.js";
import { createStatsPanel } from "../ui/components/StatsPanel.js";
import { createVirtualTable } from "../ui/components/VirtualTable.js";

const root = document.getElementById("app");

/* -------- Stats Panel -------- */

const statsPanel = createStatsPanel();
root.appendChild(statsPanel);

/* -------- Controls -------- */

let controlsState = {
  query: "",
  type: "ALL",
  sort: "NEWEST",
};

const controls = createControls({
  onChange: (next) => {
    controlsState = next;
    update();
  },
});

root.appendChild(controls);

/* -------- List -------- */

const listContainer = document.createElement("div");

root.appendChild(listContainer);

const data = generateDataset(10000);

const list = new VirtualList({
  container: listContainer,
  itemHeight: 40,

  /* -------- Create ONCE -------- */
  createItem: () => {
    const el = document.createElement("div");

    el.style.padding = "8px";
    el.style.borderBottom = "1px solid #eee";

    const text = document.createElement("span");
    el.appendChild(text);

    return el;
  },

  /* -------- Update MANY TIMES -------- */
  updateItem: (el, item) => {
    el.firstChild.textContent = `${item.type} | ${item.service} | ${item.message}`;
  },
});

/* -------- Render stats hook -------- */

list.onRender = ({ renderTime }) => {
  statsPanel.update({
    total: data.length,
    filtered: currentFilteredCount,
    renderTime,
  });
};

const tableContainer = document.createElement("div");
root.appendChild(tableContainer);

const columns = [
  { key: "timestamp", label: "Time", width: 160 },
  { key: "type", label: "Type", width: 80 },
  { key: "service", label: "Service", width: 160 },
  { key: "message", label: "Message", flex: 1 },
  { key: "duration", label: "Duration", width: 100 },
  { key: "status", label: "Status", width: 100 },
];

let sortState = {
  key: null,
  direction: "asc",
};

const table = createVirtualTable({
  container: tableContainer,
  columns,
  data: [],
  onSortChange: (nextSort) => {
    sortState = nextSort;
    update();
  },
});

/* -------- Update Flow -------- */

let currentFilteredCount = data.length;

table.onRender(({ renderTime }) => {
  statsPanel.update({
    total: data.length,
    filtered: currentFilteredCount,
    renderTime,
  });
});

function update() {
  let processed = processData(data, controlsState);

  if (sortState.key) {
    processed = [...processed].sort((a, b) => {
      const valA = a[sortState.key];
      const valB = b[sortState.key];

      if (valA < valB) return sortState.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortState.direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  /* 🔥 MUST happen before setData */
  currentFilteredCount = processed.length;

  table.setData(processed);
}

/* -------- Init -------- */

update();
