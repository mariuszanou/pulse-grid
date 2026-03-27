import VirtualList from "../../core/VirtualList.js";

export function createVirtualTable({ container, columns, data = [] }) {
  container.className = "vt";

  /* -------- Header -------- */

  const header = document.createElement("div");
  header.className = "vt__header";

  columns.forEach((col) => {
    const cell = document.createElement("div");
    cell.className = "vt__cell vt__cell--header";
    cell.textContent = col.label;

    applyColumnStyle(cell, col);

    header.appendChild(cell);
  });

  container.appendChild(header);

  /* -------- Body -------- */

  const body = document.createElement("div");
  body.className = "vt__body";

  container.appendChild(body);

  /* -------- Virtual List -------- */

  const list = new VirtualList({
    container: body,
    itemHeight: 40,

    createItem: () => {
      const row = document.createElement("div");
      row.className = "vt__row";

      columns.forEach((col) => {
        const cell = document.createElement("div");
        cell.className = "vt__cell";

        applyColumnStyle(cell, col);

        row.appendChild(cell);
      });

      return row;
    },

    updateItem: (row, item) => {
      const cells = row.children;

      columns.forEach((col, i) => {
        let value = item[col.key];

        if (col.key === "timestamp") {
          value = new Date(value).toLocaleTimeString();
        }

        if (col.key === "duration") {
          value = `${value} ms`;
        }

        cells[i].textContent = value ?? "";
      });
    },
  });

  list.setData(data);

  return {
    setData: (newData) => list.setData(newData),
  };
}

/* -------- Helpers -------- */

function applyColumnStyle(el, col) {
  if (col.width) {
    el.style.flex = `0 0 ${col.width}px`;
  } else if (col.flex) {
    el.style.flex = col.flex;
  } else {
    el.style.flex = 1;
  }
}
