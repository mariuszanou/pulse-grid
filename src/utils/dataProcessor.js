import memoize from "./memoize.js";

function process(data, { query, type, sort }) {
  let result = data;

  /* -------- Search -------- */

  if (query) {
    const q = query.toLowerCase();

    result = result.filter(
      (item) =>
        item.message.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q),
    );
  }

  /* -------- Filter -------- */

  if (type && type !== "ALL") {
    result = result.filter((item) => item.type === type);
  }

  /* -------- Sort -------- */

  if (sort === "NEWEST") {
    result = [...result].sort((a, b) => b.timestamp - a.timestamp);
  }

  if (sort === "OLDEST") {
    result = [...result].sort((a, b) => a.timestamp - b.timestamp);
  }

  return result;
}

export const processData = memoize(process);
