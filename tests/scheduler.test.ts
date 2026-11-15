import { describe, it, expect } from "vitest";
import { ConstructionScheduler } from "../src/animation/ConstructionScheduler";
const task = (id: string, dependencies: string[] = []) => ({
  id,
  dependencies,
  status: "pending" as const,
  priority: 0,
});
describe("dependency scheduler", () => {
  it("runs independent tasks concurrently and waits for parents", () => {
    const q = new ConstructionScheduler([
      task("frame"),
      task("text", ["frame"]),
      task("other"),
    ]);
    expect(q.take(3).map((t) => t.id)).toEqual(["frame", "other"]);
    q.complete("frame");
    expect(q.take(2).map((t) => t.id)).toEqual(["text"]);
    expect(q.done).toBe(false);
    q.complete("text");
    q.complete("other");
    expect(q.done).toBe(true);
  });
  it("cancels pending and running tasks and makes completion idempotent", () => {
    const q = new ConstructionScheduler([task("a"), task("b", ["a"])]);
    q.take(1);
    q.cancel();
    expect(q.take(2)).toEqual([]);
    expect(q.progress).toBe(1);
    q.complete("a");
    expect(q.progress).toBe(1);
  });
  it("rejects unknown dependencies and cycles instead of locking forever", () => {
    expect(() => new ConstructionScheduler([task("a", ["missing"])])).toThrow();
    expect(
      () => new ConstructionScheduler([task("a", ["b"]), task("b", ["a"])]),
    ).toThrow();
  });
});
