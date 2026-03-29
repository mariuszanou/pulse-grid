import VirtualList from "../../core/VirtualList.js";

export function createVirtualTable({
  container,
  columns,
  data = [],
  onSortChange,
}) {
  container.className = "vt";

  let sortState = {
    key: null,
    direction: "asc",
  };

  /* -------- Wrapper (for horizontal scroll sync) -------- */

  const wrapper = document.createElement("div");
  wrapper.className = "vt__wrapper";

  container.appendChild(wrapper);

  /* -------- Header -------- */

  const header = document.createElement("div");
  header.className = "vt__header";

  columns.forEach((col) => {
    const cell = document.createElement("div");
    cell.className = "vt__cell vt__cell--header";
    cell.textContent = col.label;

    applyColumnStyle(cell, col);

    if (col.sortable) {
      cell.classList.add("is-sortable");

      cell.addEventListener("click", () => {
        if (sortState.key === col.key) {
          sortState.direction = sortState.direction === "asc" ? "desc" : "asc";
        } else {
          sortState.key = col.key;
          sortState.direction = "asc";
        }

        updateSortIndicators();

        if (onSortChange) {
          onSortChange({ ...sortState });
        }
      });
    }

    header.appendChild(cell);
  });

  wrapper.appendChild(header);

  /* -------- Body -------- */

  const body = document.createElement("div");
  body.className = "vt__body";

  wrapper.appendChild(body);

  /* -------- Scroll Sync -------- */

  body.addEventListener("scroll", () => {
    header.scrollLeft = body.scrollLeft;
  });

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

      // Expose type + status as data attributes so CSS can color rows
      if (item.type) row.dataset.type = item.type;
      if (item.status) row.dataset.status = item.status;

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

  /* -------- Helpers -------- */

  function updateSortIndicators() {
    const headerCells = header.children;

    columns.forEach((col, i) => {
      const cell = headerCells[i];

      cell.classList.remove("is-sorted-asc", "is-sorted-desc");

      if (sortState.key === col.key) {
        cell.classList.add(
          sortState.direction === "asc" ? "is-sorted-asc" : "is-sorted-desc",
        );
      }
    });
  }

  return {
    setData: (newData) => list.setData(newData),
    getSort: () => sortState,

    /* 🔥 expose for stats */
    onRender: (cb) => {
      list.onRender = cb;
    },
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
