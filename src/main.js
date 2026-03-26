import VirtualList from "./core/VirtualList.js";
import { generateDataset } from "./utils/dataGenerator.js";

const container = document.getElementById("app");

const listContainer = document.createElement("div");
listContainer.style.height = "500px";
listContainer.style.border = "1px solid #ccc";

container.appendChild(listContainer);

const data = generateDataset(10000);

const list = new VirtualList({
  container: listContainer,
  itemHeight: 40,
  renderItem: (item) => {
    const el = document.createElement("div");

    el.textContent = `${item.type} | ${item.service} | ${item.message}`;
    el.style.padding = "8px";
    el.style.borderBottom = "1px solid #eee";

    return el;
  },
});

list.setData(data);
