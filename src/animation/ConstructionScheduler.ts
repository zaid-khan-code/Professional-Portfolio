export interface QueueTask {
  id: string;
  dependencies: string[];
  priority: number;
  status: "pending" | "running" | "complete" | "cancelled";
}
export class ConstructionScheduler<T extends QueueTask> {
  readonly tasks: T[];
  constructor(tasks: T[]) {
    this.tasks = tasks;
    const ids = new Set(tasks.map((t) => t.id));
    if (ids.size !== tasks.length) throw Error("Duplicate task IDs");
    const visiting = new Set<string>(),
      done = new Set<string>();
    const visit = (id: string) => {
      if (visiting.has(id)) throw Error("Cyclic task dependency");
      if (done.has(id)) return;
      const task = tasks.find((t) => t.id === id);
      if (!task) throw Error("Unknown dependency " + id);
      visiting.add(id);
      task.dependencies.forEach(visit);
      visiting.delete(id);
      done.add(id);
    };
    tasks.forEach((t) => visit(t.id));
  }
  take(count: number, eligible: (task: T) => boolean = () => true) {
    const completed = new Set(
      this.tasks.filter((t) => t.status === "complete").map((t) => t.id),
    );
    const ready = this.tasks
      .filter(
        (t) =>
          t.status === "pending" &&
          eligible(t) &&
          t.dependencies.every((id) => completed.has(id)),
      )
      .sort((a, b) => b.priority - a.priority)
      .slice(0, count);
    ready.forEach((t) => (t.status = "running"));
    return ready;
  }
  complete(id: string) {
    const t = this.tasks.find((t) => t.id === id);
    if (t && t.status !== "cancelled") t.status = "complete";
  }
  cancel() {
    this.tasks.forEach((t) => {
      if (t.status !== "complete") t.status = "cancelled";
    });
  }
  get done() {
    return this.tasks.every(
      (t) => t.status === "complete" || t.status === "cancelled",
    );
  }
  get progress() {
    return this.tasks.length
      ? this.tasks.filter(
          (t) => t.status === "complete" || t.status === "cancelled",
        ).length / this.tasks.length
      : 1;
  }
}
