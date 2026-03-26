export default class VirtualList {
  constructor({ container, itemHeight = 40, renderItem }) {
    if (!container) {
      throw new Error("VirtualList requires a container");
    }

    this.container = container;
    this.itemHeight = itemHeight;
    this.renderItem = renderItem;

    this.data = [];

    this.viewportHeight = this.container.clientHeight;

    this.startIndex = 0;
    this.endIndex = 0;

    this.visibleCount = Math.ceil(this.viewportHeight / this.itemHeight);

    this.scrollTop = 0;

    this.init();
  }

  init() {
    this.container.style.overflowY = "auto";
    this.container.style.position = "relative";

    this.inner = document.createElement("div");
    this.inner.style.position = "relative";

    this.container.appendChild(this.inner);

    this.container.addEventListener("scroll", () => {
      this.onScroll();
    });
  }

  setData(data) {
    this.data = data;
    this.totalHeight = this.data.length * this.itemHeight;

    this.inner.style.height = `${this.totalHeight}px`;

    this.render();
  }

  onScroll() {
    this.scrollTop = this.container.scrollTop;

    const newStartIndex = Math.floor(this.scrollTop / this.itemHeight);

    if (newStartIndex !== this.startIndex) {
      this.startIndex = newStartIndex;
      this.render();
    }
  }

  render() {
    this.endIndex = Math.min(
      this.startIndex + this.visibleCount + 1,
      this.data.length,
    );

    this.inner.innerHTML = "";

    for (let i = this.startIndex; i < this.endIndex; i++) {
      const item = this.data[i];

      const el = this.renderItem(item, i);

      el.style.position = "absolute";
      el.style.top = `${i * this.itemHeight}px`;
      el.style.height = `${this.itemHeight}px`;
      el.style.left = "0";
      el.style.right = "0";

      this.inner.appendChild(el);
    }
  }
}
