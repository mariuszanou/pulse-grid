export default class VirtualList {
  constructor({ container, itemHeight = 40, createItem, updateItem }) {
    if (!container) throw new Error("VirtualList requires a container");

    this.container = container;
    this.itemHeight = itemHeight;

    this.createItem = createItem;
    this.updateItem = updateItem;

    this.data = [];

    this.viewportHeight = this.container.clientHeight;
    this.visibleCount = Math.ceil(this.viewportHeight / this.itemHeight) + 2;

    this.startIndex = 0;

    this.pool = [];
    this.rafId = null;

    this.onRender = null;

    this.init();
  }

  init() {
    this.container.style.overflowY = "auto";
    this.container.style.position = "relative";

    this.inner = document.createElement("div");
    this.inner.style.position = "relative";

    this.container.appendChild(this.inner);

    this.container.addEventListener("scroll", () => {
      this.handleScroll();
    });
  }

  setData(data) {
    this.data = data;

    this.totalHeight = this.data.length * this.itemHeight;
    this.inner.style.height = `${this.totalHeight}px`;

    this.createPool();
    this.render();
  }

  /* -------- Create pool ONCE -------- */

  createPool() {
    this.inner.innerHTML = "";
    this.pool = [];

    for (let i = 0; i < this.visibleCount; i++) {
      const wrapper = document.createElement("div");

      wrapper.style.position = "absolute";
      wrapper.style.left = "0";
      wrapper.style.right = "0";
      wrapper.style.height = `${this.itemHeight}px`;
      wrapper.style.willChange = "transform";

      const content = this.createItem();

      wrapper.appendChild(content);

      this.inner.appendChild(wrapper);

      this.pool.push({
        wrapper,
        content,
      });
    }
  }

  /* -------- Scroll (rAF) -------- */

  handleScroll() {
    if (this.rafId) return;

    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;

      const scrollTop = this.container.scrollTop;

      const newStartIndex = Math.floor(scrollTop / this.itemHeight);

      if (newStartIndex !== this.startIndex) {
        this.startIndex = newStartIndex;
        this.render();
      }
    });
  }

  /* -------- Render (in-place updates) -------- */

  render() {
    const t0 = performance.now();

    const endIndex = Math.min(
      this.startIndex + this.visibleCount,
      this.data.length,
    );

    for (let i = 0; i < this.pool.length; i++) {
      const dataIndex = this.startIndex + i;
      const { wrapper, content } = this.pool[i];

      if (dataIndex >= this.data.length) {
        wrapper.style.display = "none";
        continue;
      }

      const item = this.data[dataIndex];

      /* -------- UPDATE IN PLACE -------- */
      this.updateItem(content, item, dataIndex);

      wrapper.style.display = "block";

      /* -------- Position -------- */
      wrapper.style.transform = `translateY(${dataIndex * this.itemHeight}px)`;
    }

    const t1 = performance.now();
    const renderTime = t1 - t0;

    if (this.onRender) {
      this.onRender({
        startIndex: this.startIndex,
        endIndex,
        visibleCount: this.visibleCount,
        renderTime,
      });
    }
  }
}
