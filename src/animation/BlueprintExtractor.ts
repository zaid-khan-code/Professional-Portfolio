import type { Blueprint, Bounds, TaskType } from "./types";
function geometry(node: HTMLElement, viewport: HTMLElement): Bounds {
  const r = node.getBoundingClientRect(),
    v = viewport.getBoundingClientRect();
  return {
    x: r.left - v.left,
    y: r.top - v.top + viewport.scrollTop,
    width: r.width,
    height: r.height,
  };
}
function textGeometry(node: HTMLElement) {
  const bounds = node.getBoundingClientRect();
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
  const range = document.createRange();
  const result: { path: string; x: number; y: number }[] = [];
  let first: Text | undefined;
  for (const text of textNodes) {
    if (!text.length) continue;
    first ??= text;
    for (let i = 1; i <= text.length; i++) {
      range.setStart(first, 0);
      range.setEnd(text, i);
      const rects = [...range.getClientRects()].filter(
        (r) => r.width && r.height,
      );
      if (!rects.length) continue;
      const path = rects
        .map(
          (r) =>
            `M${(r.left - bounds.left - 1).toFixed(1)} ${(r.top - bounds.top - 2).toFixed(1)}h${(r.width + 2).toFixed(1)}v${(r.height + 4).toFixed(1)}h-${(r.width + 2).toFixed(1)}Z`,
        )
        .join("");
      const last = rects.at(-1)!;
      result.push({
        path,
        x: last.right - bounds.left,
        y: last.bottom - bounds.top,
      });
    }
  }
  return result;
}
export function extractBlueprints(viewport: HTMLElement): Blueprint[] {
  const nodes = [
    ...viewport.querySelectorAll<HTMLElement>("[data-build]"),
  ].filter((n) => {
    const r = n.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  const ids = new Map(nodes.map((n, i) => [n, "layer-" + i]));
  const tasks: Blueprint[] = nodes.map((node, index) => {
    const bounds = geometry(node, viewport);
    let parent = node.parentElement;
    while (parent && !ids.has(parent)) parent = parent.parentElement;
    const dependencies = parent && ids.has(parent) ? [ids.get(parent)!] : [];
    const type = (node.dataset.build || "TEXT_TYPE") as TaskType;
    const section = node.closest("section")?.id || "header";
    let source: Bounds | undefined;
    if (type === "DUPLICATE") {
      const previous = nodes
        .slice(0, index)
        .reverse()
        .find(
          (n) =>
            n.parentElement === node.parentElement &&
            n.closest("section")?.id === section,
        );
      if (previous) {
        dependencies.push(ids.get(previous)!);
        source = geometry(previous, viewport);
      }
    }
    return {
      id: ids.get(node)!,
      dependencies,
      priority: 100000 - Math.round(bounds.y),
      status: "pending",
      type,
      node,
      sectionId: section,
      bounds,
      duration:
        type === "TEXT_TYPE"
          ? Math.min(1.6, 0.45 + (node.textContent?.length || 0) * 0.009)
          : type === "IMAGE_REVEAL"
            ? 1.3
            : type === "DUPLICATE"
              ? 1.0
              : 0.85,
      source,
      original: {
        visibility: node.style.visibility,
        clipPath: node.style.clipPath,
        filter: node.style.filter,
        transform:node.style.transform,
        transformOrigin:node.style.transformOrigin,
      },
    };
  });
  for (const [i, node] of [
    ...viewport.querySelectorAll<HTMLElement>("section,header,footer"),
  ].entries()) {
    const bounds = geometry(node, viewport);
    tasks.push({
      id: "guide-" + i,
      dependencies: [],
      priority: 100010 - Math.round(bounds.y),
      status: "pending",
      type: "GUIDE_CREATE",
      node,
      sectionId: node.id || node.closest("section")?.id || "header",
      bounds: {
        ...bounds,
        height: Math.min(bounds.height, viewport.clientHeight),
      },
      duration: 0.7,
      synthetic: true,
      original: { visibility: "", clipPath: "", filter: "" },
    });
    tasks.push({
      id: "line-" + i,
      dependencies: ["guide-" + i],
      priority: 100009 - Math.round(bounds.y),
      status: "pending",
      type: "LINE_DRAW",
      node,
      sectionId: node.id || node.closest("section")?.id || "header",
      bounds: { x: bounds.x, y: bounds.y, width: bounds.width, height: 1 },
      duration: 0.65,
      synthetic: true,
      original: { visibility: "", clipPath: "", filter: "" },
    });
  }
  // Border layers retain their original geometry while their actual line is drawn.
  for (const [i, node] of [...viewport.querySelectorAll<HTMLElement>("*")]
    .filter((n) => {
      const s = getComputedStyle(n);
      return (
        n.getBoundingClientRect().height > 0 &&
        [
          s.borderTopWidth,
          s.borderBottomWidth,
          s.borderLeftWidth,
          s.borderRightWidth,
        ].some((w) => parseFloat(w) > 0)
      );
    })
    .entries()) {
    const bounds = geometry(node, viewport);
    const parent = tasks.find((t) => t.node === node && !t.synthetic);
    tasks.push({
      id: "border-" + i,
      dependencies: parent ? [parent.id] : [],
      priority: 99990 - Math.round(bounds.y),
      status: "pending",
      type: "LINE_DRAW",
      node,
      sectionId: node.closest("section")?.id || "header",
      bounds: { ...bounds, height: 1 },
      duration: 0.5,
      synthetic: true,
      original: {
        visibility: "",
        clipPath: "",
        filter: "",
        borderColor: node.style.borderColor,
      },
    });
  }
  // Measure all typography before hiding anything. Range geometry follows the real font and line wraps.
  tasks.forEach((task) => {
    if (task.type === "TEXT_TYPE" && !task.node.querySelector("[data-build]"))
      task.textSteps = textGeometry(task.node);
  });
  tasks.forEach((task) => {
    if (!task.synthetic) task.node.style.visibility = "hidden";
    else if (task.original.borderColor !== undefined)
      task.node.style.borderColor = "transparent";
  });
  return tasks;
}
export function restoreBlueprint(task: Blueprint) {
  if (task.synthetic) {
    if (task.original.borderColor !== undefined)
      task.node.style.borderColor = task.original.borderColor;
    return;
  }
  Object.assign(task.node.style, task.original);
}
