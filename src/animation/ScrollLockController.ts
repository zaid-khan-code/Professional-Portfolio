export class ScrollLockController {
  private controller?: AbortController;
  private block = (e: Event) => {
    e.preventDefault();
  };
  constructor(private viewport: HTMLElement) {}
  lock() {
    this.unlock();
    this.controller = new AbortController();
    const signal = this.controller.signal;
    this.viewport.classList.add("locked");
    this.viewport.inert = true;
    for (const type of ["wheel", "touchmove"])
      this.viewport.addEventListener(type, this.block, {
        passive: false,
        signal,
      });
    window.addEventListener(
      "keydown",
      (e) => {
        if (
          [
            "ArrowDown",
            "ArrowUp",
            "ArrowLeft",
            "ArrowRight",
            "PageDown",
            "PageUp",
            " ",
            "Home",
            "End",
          ].includes(e.key) &&
          !(
            e.target instanceof HTMLElement &&
            e.target.closest(".construction-toolbar")
          )
        )
          e.preventDefault();
      },
      { signal },
    );
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape")
          document.querySelector<HTMLButtonElement>(".skip-intro")?.click();
      },
      { signal },
    );
  }
  unlock() {
    this.controller?.abort();
    this.viewport.classList.remove("locked");
    this.viewport.inert = false;
  }
}
