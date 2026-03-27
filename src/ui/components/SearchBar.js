import debounce from "../../utils/debounce.js";

export function createSearchBar({ onChange }) {
  const wrapper = document.createElement("div");
  wrapper.className = "controls";

  const input = document.createElement("input");
  input.placeholder = "Search logs...";

  const debounced = debounce((value) => {
    onChange({ query: value });
  }, 300);

  input.addEventListener("input", (e) => {
    debounced(e.target.value);
  });

  wrapper.appendChild(input);

  return wrapper;
}

export function createControls({ onChange }) {
  const wrapper = document.createElement("div");
  wrapper.className = "controls";

  const input = document.createElement("input");
  input.placeholder = "Search logs...";

  const filter = document.createElement("select");
  ["ALL", "INFO", "WARN", "ERROR"].forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    filter.appendChild(opt);
  });

  const sort = document.createElement("select");
  ["NEWEST", "OLDEST"].forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    sort.appendChild(opt);
  });

  let state = {
    query: "",
    type: "ALL",
    sort: "NEWEST",
  };

  const emit = () => onChange({ ...state });

  const debounced = debounce((value) => {
    state.query = value;
    emit();
  }, 300);

  input.addEventListener("input", (e) => {
    debounced(e.target.value);
  });

  filter.addEventListener("change", (e) => {
    state.type = e.target.value;
    emit();
  });

  sort.addEventListener("change", (e) => {
    state.sort = e.target.value;
    emit();
  });

  wrapper.append(input, filter, sort);

  return wrapper;
}
