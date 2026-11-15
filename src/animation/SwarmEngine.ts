import { trailSample, trailDuration } from "./DockingTrail";
import { agentIdentity } from "./identities";
import { gsap } from "gsap";
import { ConstructionScheduler } from "./ConstructionScheduler";
import { extractBlueprints, restoreBlueprint } from "./BlueprintExtractor";
import { CursorAgent } from "./CursorAgent";
import { AutoTourController } from "./AutoTourController";
import { ScrollLockController } from "./ScrollLockController";
import { AudioEngine } from "./AudioEngine";
import type { Blueprint, Phase, TourSnapshot } from "./types";
const colors = [
  "#ef3d58",
  "#a4b8ff",
  "#e8c792",
  "#80d5ba",
  "#d7a5d8",
  "#eeeae3",
  "#ef975c",
  "#a9cd75",
  "#f899b0",
  "#8bd4ef",
  "#c5a2ef",
  "#eee17d",
];
interface Active {
  task: Blueprint;
  agent: CursorAgent;
  elapsed: number;
  lastChar: number;
  fromX: number;
  fromY: number;
}
export class SwarmEngine {
  private cursorImages = new Map<string, HTMLImageElement>();
  private iconImages = new Map<string, HTMLImageElement>();
  private finaleTweens: gsap.core.Tween[] = [];
  private docked = 0;
  private replayBuild?: { rect: DOMRect; p: number };
  private tasks: Blueprint[] = [];
  private queue?: ConstructionScheduler<Blueprint>;
  private agents: CursorAgent[] = [];
  private active: Active[] = [];
  private raf = 0;
  private last = 0;
  private introStarted=0;
  private phase: Phase = "INITIALIZING";
  private disposed = false;
  private cancelled = false;
  private completed = 0;
  private speed = 1;
  private visited = new Set<string>();
  private section = "home";
  private frame = 0;
  private ctx: CanvasRenderingContext2D;
  private tour: AutoTourController;
  private lock: ScrollLockController;
  readonly audio = new AudioEngine();
  private resizeObserver: ResizeObserver;
  private width = 0;
  private watchdog = 0;
  private activeWatchdog = 0;
  constructor(
    private viewport: HTMLElement,
    private canvas: HTMLCanvasElement,
    private emit: (state: TourSnapshot) => void,
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Canvas 2D unavailable");
    this.ctx = ctx;
    for (let i = 0; i < 3; i++) {
      const src = agentIdentity(i).asset!;
      const image = new Image();
      image.src = src;
      this.cursorImages.set(src, image);
      const iconSrc = agentIdentity(i).icon;
      const icon = new Image();
      icon.src = iconSrc;
      this.iconImages.set(iconSrc, icon);
    }
    this.tour = new AutoTourController(viewport);
    this.lock = new ScrollLockController(viewport);
    this.width = viewport.clientWidth;
    this.resizeObserver = new ResizeObserver(() => {
      this.canvasSize();
      if (
        Math.abs(this.width - viewport.clientWidth) > 10 &&
        !["LIVE", "ERROR", "INITIALIZING"].includes(this.phase)
      ) {
        this.finish(
          "Viewport resized. Layout recalculated; replay is available.",
        );
      }
      this.width = viewport.clientWidth;
    });
    this.resizeObserver.observe(viewport);
    this.canvasSize();
  }
  private canvasSize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = innerWidth * dpr;
    this.canvas.height = innerHeight * dpr;
    this.canvas.style.width = innerWidth + "px";
    this.canvas.style.height = innerHeight + "px";
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  private publish() {
    if (this.disposed) return;
    this.emit({
      phase: this.phase,
      completed: this.completed,
      total: this.tasks.length,
      agents: this.agents.length - this.docked,
      docked: this.docked,
      agentStates: this.agents.map((a) => ({
        id: a.id,
        kind: a.identity.kind,
        label: a.identity.label,
        status: a.docked
          ? "docked"
          : a.taskId
            ? "working"
            : a.docking ||
                this.phase === "AUTO_TOURING" ||
                this.phase === "RETURNING_TO_TOP"
              ? "moving"
              : "idle",
        tool: a.tool,
      })),
      speed: this.speed,
      section: this.section,
      visited: [...this.visited],
    });
  }
  setSpeed(value: number) {
    this.speed = value;
    this.tour.speed(value);
    this.publish();
  }
  private state(phase: Phase) {
    this.phase = phase;
    this.publish();
  }
  async start() {
    try {
      this.lock.lock();
      this.width = this.viewport.clientWidth;
      this.viewport.scrollTop = 0;
      this.state("PREPARING");
      this.watchdog = window.setTimeout(
        () =>
          this.finish(
            "Preparation timed out; complete portfolio is available.",
          ),
        20000,
      );
      await Promise.race([
        Promise.all([
          document.fonts.ready,
          ...[...this.cursorImages.values(), ...this.iconImages.values()].map(
            (image) => image.decode().catch(() => {}),
          ),
          ...[...this.viewport.querySelectorAll("img")].map(async (img) => {
            img.loading = "eager";
            try {
              await img.decode();
            } catch {
              /* Missing media must not trap the intro. */
            }
          }),
        ]),
        new Promise<void>((resolve) => setTimeout(resolve, 10000)),
      ]);
      if (this.cancelled || this.disposed) return;
      this.tasks = extractBlueprints(this.viewport);
      this.queue = new ConstructionScheduler(this.tasks);
      this.agents = Array.from(
        { length: innerWidth < 600 ? 6 : innerWidth < 1000 ? 10 : 12 },
        (_, i) =>
          new CursorAgent(
            i,
            colors[i % colors.length],
            innerWidth,
            innerHeight,
          ),
      );
      document.documentElement.classList.remove("preparing");
      clearTimeout(this.watchdog);
      this.state("SWARM_INTRO");
      this.last = performance.now();
      this.introStarted=this.last;
      this.raf = requestAnimationFrame(this.tick);
      await this.delay(1000);
      if (this.cancelled) return;
      this.state("CONSTRUCTING");
      this.activeWatchdog = window.setTimeout(
        () =>
          this.finish("Construction timeout; complete portfolio is available."),
        240000,
      );
      // Tour stops are derived from task geometry, not a fixed-duration page scroll.
      const step = Math.max(220, this.viewport.clientHeight * 0.64);
      const max = this.viewport.scrollHeight - this.viewport.clientHeight;
      const stops = [
        ...new Set([
          0,
          ...this.tasks.map((t) =>
            Math.min(
              max,
              Math.floor(Math.max(0, t.bounds.y - 75) / step) * step,
            ),
          ),
          max,
        ]),
      ].sort((a, b) => a - b);
      for (const top of stops) {
        if (this.cancelled) return;
        if (top > this.viewport.scrollTop + 5) {
          this.state("AUTO_TOURING");
          await this.tour.moveTo(top, this.speed);
        }
        if (this.cancelled) return;
        this.state("CONSTRUCTING");
        const limit =
          top === max ? Infinity : top + this.viewport.clientHeight * 0.9;
        const inSlice = (t: Blueprint) => t.bounds.y <= limit;
        let guard = 0;
        while (
          (!this.cancelled &&
            this.tasks.some((t) => t.status === "pending" && inSlice(t))) ||
          (!this.cancelled && this.active.length > 0)
        ) {
          this.assign(inSlice);
          await this.delay(30);
          if (++guard > 1200) throw Error("Unresolved construction dependency");
        }
        await this.delay(180 / this.speed);
      }
      if (this.cancelled) return;
      if (!this.queue.done) throw Error("Not all layers completed");
      this.state("RETURNING_TO_TOP");
      this.audio.tick("AUTO_TOURING");
      await this.tour.moveTo(0, this.speed);
      if (this.cancelled) return;
      this.state("DOCKING_TO_REPLAY");
      await this.delay(80);
      const button = document.getElementById("replay-control");
      if (!button) throw Error("Replay destination unavailable");
      const replayRect = button.getBoundingClientRect();
      const painter = this.agents[0];
      painter.docking = true;
      const from = { x: painter.x, y: painter.y },
        approach = { p: 0 };
      await this.tween(approach, {
        p: 1,
        duration: 0.35 / this.speed,
        onUpdate: () => {
          painter.x = from.x + (replayRect.left - from.x) * approach.p;
          painter.y = from.y + (replayRect.top - from.y) * approach.p;
        },
      });
      if (this.cancelled) return;
      const draw = { p: 0 };
      this.replayBuild = { rect: replayRect, p: 0 };
      await this.tween(draw, {
        p: 1,
        duration: 0.55 / this.speed,
        ease: "none",
        onUpdate: () => {
          if (!this.replayBuild) return;
          this.replayBuild.p = draw.p;
          painter.x = replayRect.left + replayRect.width * draw.p;
          painter.y = replayRect.top + replayRect.height * draw.p;
          button.style.clipPath = `inset(0 ${(1 - draw.p) * 100}% 0 0)`;
        },
      });
      this.replayBuild = undefined;
      painter.docking = false;
      const rect = button.getBoundingClientRect();
      const target = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
      const trailStart = { x: innerWidth * 0.48, y: innerHeight * 0.38 };
      const origins = this.agents.map((agent) => ({ x: agent.x, y: agent.y }));
      this.agents.forEach((agent) => (agent.docking = true));
      const gather = { p: 0 };
      await this.tween(gather, {
        p: 1,
        duration: 0.25 / this.speed,
        ease: "power2.out",
        onUpdate: () => {
          this.agents.forEach((agent, i) => {
            const point = trailSample(0, i, trailStart, target);
            agent.x = origins[i].x + (point.x - origins[i].x) * gather.p;
            agent.y = origins[i].y + (point.y - origins[i].y) * gather.p;
          });
        },
      });
      if (this.cancelled) return;
      const clock = { time: 0 };
      await this.tween(clock, {
        time: trailDuration(this.agents.length),
        duration: trailDuration(this.agents.length) / this.speed,
        ease: "none",
        onUpdate: () => {
          this.agents.forEach((agent, i) => {
            if (agent.docked) return;
            const point = trailSample(clock.time, i, trailStart, target);
            agent.x = point.x;
            agent.y = point.y;
            agent.scale = point.scale;
            if (point.docked) {
              agent.docked = true;
              agent.docking = false;
              this.docked++;
              this.audio.tick("DOCK");
              gsap.fromTo(
                button,
                { scale: 1.05, borderColor: agent.color },
                {
                  scale: 1,
                  duration: 0.08 / this.speed,
                  overwrite: true,
                  clearProps: "transform,borderColor",
                },
              );
              this.publish();
            }
          });
        },
      });
      if (this.cancelled) return;
      this.audio.tick("COMPLETE");
      if (!this.cancelled) this.finish();
    } catch (error) {
      this.finish(
        error instanceof Error ? error.message : "Animation unavailable",
      );
    }
  }
  private delay(ms: number) {
    return new Promise<void>((r) => setTimeout(r, ms));
  }
  private assign(eligible: (task: Blueprint) => boolean) {
    if (!this.queue) return;
    const free = this.agents.filter((a) => !a.taskId);
    const next = this.queue.take(free.length, eligible);
    next.forEach((task, index) => {
      const agent = free[index];
      task.agentId = agent.id;
      agent.taskId = task.id;
      agent.tool = task.type;
      this.visited.add(task.sectionId);
      this.section = task.sectionId;
      this.active.push({
        task,
        agent,
        elapsed: 0,
        lastChar: -1,
        fromX: agent.x,
        fromY: agent.y,
      });
    });
  }
  private tick = (now: number) => {
    if (this.cancelled || this.disposed) return;
    try {
      const realDt = Math.min((now - this.last) / 1000, 0.04);
      this.last = now;
      const dt = realDt * this.speed;
      this.frame++;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const run of [...this.active]) {
        const { task, agent } = run;
        run.elapsed += dt;
        const travel = 0.35;
        const move = Math.min(run.elapsed / travel, 1);
        const work = Math.min(
          Math.max(0, (run.elapsed - travel) / task.duration),
          1,
        );
        const p = work;
        const b = task.bounds;
        const sy = b.y - this.viewport.scrollTop;
        const x = b.x,
          y = sy,
          w = b.width,
          h = b.height;
        const clampedY = Math.max(22, Math.min(innerHeight - 90, y));
        let tx = x + Math.min(w, 8),
          ty = clampedY;
        ctx.save();
        ctx.strokeStyle = agent.color;
        ctx.fillStyle = agent.color;
        ctx.lineWidth = 1;
        if (task.type === "TEXT_TYPE") {
          const textScale = task.node.classList.contains("timeline-year")
            ? 0.82 + 0.18 * work
            : 1;
          if (textScale !== 1) {
            task.node.style.transformOrigin = "left top";
            task.node.style.transform = `scale(${textScale})`;
          }
          const steps = task.textSteps || [];
          const n = Math.min(steps.length, Math.floor(work * steps.length));
          if (n > 0) {
            const s = steps[n - 1];
            task.node.style.visibility = "visible";
            task.node.style.clipPath = `path('${s.path}')`;
            tx = x + s.x * textScale;
            ty = y + s.y * textScale;
            ctx.fillRect(tx, ty - 14, 1.5, 17);
            if (n !== run.lastChar) {
              this.audio.tick("TEXT_TYPE");
              run.lastChar = n;
            }
          } else {
            tx = x;
            ty = clampedY;
          }
          if (!steps.length && work > 0) {
            task.node.style.visibility = "visible";
            task.node.style.clipPath = `inset(0 ${100 - work * 100}% 0 0)`;
          }
        } else if (task.type === "GUIDE_CREATE") {
          tx = x + w * work;
          ty = clampedY;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(0, ty);
          ctx.lineTo(tx, ty);
          ctx.moveTo(tx, 0);
          ctx.lineTo(tx, innerHeight);
          ctx.stroke();
          ctx.setLineDash([]);
          this.badge(
            tx,
            ty,
            `${Math.round(x + w * work)}px GUIDE`,
            agent.color,
          );
        } else if (task.type === "LINE_DRAW") {
          const vertical = h > w * 2;
          tx = vertical ? x : x + w * work;
          ty = vertical ? y + h * work : clampedY;
          ctx.beginPath();
          ctx.moveTo(x, vertical ? y : ty);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.fillRect(x - 2, (vertical ? y : ty) - 2, 4, 4);
          ctx.fillRect(tx - 2, ty - 2, 4, 4);
          if (!task.synthetic) {
            task.node.style.visibility = "visible";
            task.node.style.clipPath = vertical
              ? `inset(0 0 ${(1 - work) * 100}% 0)`
              : `inset(0 ${(1 - work) * 100}% 0 0)`;
          }
        } else if (task.type === "DUPLICATE") {
          const source = task.source || { ...b, x: b.x - 80 };
          const fromY = source.y - this.viewport.scrollTop;
          const gx = source.x + (x - source.x) * work,
            gy = fromY + (y - fromY) * work;
          tx = gx + w;
          ty = gy + Math.min(h, 80);
          ctx.setLineDash([4, 3]);
          ctx.strokeRect(
            gx,
            gy,
            Math.min(w, innerWidth),
            Math.min(h, innerHeight * 0.7),
          );
          ctx.setLineDash([]);
          ctx.globalAlpha = 0.13;
          ctx.fillRect(gx, gy, w, Math.min(h, innerHeight * 0.7));
          ctx.globalAlpha = 1;
          this.badge(
            tx,
            ty,
            `⌥ COPY · ${Math.round(Math.abs(x - source.x) || Math.abs(y - fromY))}px`,
            agent.color,
          );
          if (work > 0.82) {
            task.node.style.visibility = "visible";
            task.node.style.clipPath = `inset(0 ${Math.max(0, (1 - work) * 500)}% 0 0)`;
          }
        } else {
          if (task.type === "IMAGE_REVEAL" && work > 0.1 && work < 0.45) {
            ctx.fillStyle = "#17171c";
            ctx.fillRect(x, Math.max(12, y), w, Math.min(h, innerHeight * 0.8));
          }
          const draw = Math.min(work * 1.8, 1);
          tx = x + w * draw;
          ty = y + h * draw;
          const dh = Math.min(h * draw, innerHeight * 0.8);
          ctx.strokeRect(x, Math.max(12, y), w * draw, dh);
          this.badge(
            tx,
            Math.min(ty, innerHeight - 90),
            `${Math.round(w * draw)} × ${Math.round(h * draw)}`,
            agent.color,
          );
          if (task.type === "IMAGE_REVEAL" && work > 0.45) {
            const reveal = (work - 0.45) / 0.55;
            task.node.style.visibility = "visible";
            task.node.style.clipPath = `inset(0 0 ${(1 - reveal) * 100}% 0)`;
            tx = x + w;
            ty = y + h * reveal;
            ctx.beginPath();
            ctx.moveTo(x, ty);
            ctx.lineTo(x + w, ty);
            ctx.stroke();
          } else if (task.type === "STYLE_APPLY" && work > 0.4) {
            task.node.style.visibility = "visible";
            task.node.style.clipPath = `inset(0 ${100 - ((work - 0.4) / 0.6) * 100}% 0 0)`;
          } else if (task.type === "RECTANGLE_DRAW" && work > 0.7) {
            task.node.style.visibility = "visible";
            task.node.style.clipPath = `inset(0 ${Math.max(0, (1 - work) * 333)}% 0 0)`;
          }
        }
        ctx.restore();
        agent.target = {
          x: Math.min(innerWidth - 16, Math.max(12, tx)),
          y: Math.min(innerHeight - 70, Math.max(20, ty)),
        };
        if (move < 1) {
          const ease = 1 - Math.pow(1 - move, 3);
          agent.target = {
            x: run.fromX + (x - run.fromX) * ease,
            y: run.fromY + (clampedY - run.fromY) * ease,
          };
        }
        agent.x = agent.target.x;
        agent.y = agent.target.y;
        if (p >= 1) {
          restoreBlueprint(task);
          this.queue?.complete(task.id);
          agent.taskId = undefined;
          agent.tool = "pointer";
          this.active = this.active.filter((a) => a !== run);
          this.completed++;
          this.audio.tick(task.type);
        }
      }
      if (this.replayBuild) {
        const { rect, p } = this.replayBuild;
        ctx.strokeStyle = this.agents[0].color;
        ctx.strokeRect(rect.left, rect.top, rect.width * p, rect.height * p);
      }
      for (const agent of this.agents) {
        if (agent.docked) continue;
        if(this.phase==='SWARM_INTRO'){
          const t=(now-this.introStarted)/1000*Math.PI*2+agent.id/this.agents.length*Math.PI*2;
          const radius=Math.min(innerWidth*.25,125);
          agent.x=innerWidth*.5+Math.cos(t)*radius;agent.y=innerHeight*.44+Math.sin(t)*radius;
        }else if (!agent.taskId && !agent.docking) {
          const t = now * 0.001 + agent.id * 0.52;
          const final = this.phase === "FINALIZING";
          agent.target = {
            x:
              innerWidth * (final ? 0.5 : 0.5) +
              Math.cos(t * 1.3) *
                (final ? 45 : Math.min(innerWidth * 0.35, 200)),
            y:
              innerHeight * (final ? 0.55 : 0.4) +
              Math.sin(t * 1.1) * (final ? 35 : 90),
          };
        }
        if (!agent.taskId && !agent.docking&&this.phase!=="SWARM_INTRO")
          agent.move(realDt, this.agents, false);
        agent.orient(realDt);
        this.drawCursor(agent);
      }
      if (this.frame % 8 === 0) this.publish();
      this.raf = requestAnimationFrame(this.tick);
    } catch (e) {
      this.finish(e instanceof Error ? e.message : "Renderer failure");
    }
  };
  private badge(x: number, y: number, label: string, color: string) {
    const ctx = this.ctx;
    ctx.font = "9px monospace";
    const width = ctx.measureText(label).width + 10;
    const bx = Math.min(innerWidth - width - 6, Math.max(3, x + 7)),
      by = Math.max(15, Math.min(innerHeight - 80, y + 15));
    ctx.fillStyle = "#16161c";
    ctx.fillRect(bx, by - 11, width, 16);
    ctx.strokeStyle = color;
    ctx.strokeRect(bx, by - 11, width, 16);
    ctx.fillStyle = color;
    ctx.fillText(label, bx + 5, by);
  }
  private drawCursor(a: CursorAgent) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.scale(a.scale, a.scale);
    ctx.strokeStyle = "#090909";
    ctx.fillStyle = a.color;
    ctx.lineWidth = 1.3;
    const identity = a.identity;
    ctx.save();
    ctx.rotate(a.angle);
    const cursorImage = identity.asset
      ? this.cursorImages.get(identity.asset)
      : undefined;
    if (identity.asset && cursorImage?.complete && cursorImage.naturalWidth) {
      ctx.drawImage(
        cursorImage,
        -identity.hotspotX,
        -identity.hotspotY,
        identity.width,
        identity.height,
      );
    } else {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(12, 25);
      ctx.lineTo(0, 19);
      ctx.lineTo(-12, 25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    if (a.tool === "TEXT_TYPE") {
      ctx.fillRect(-1, -7, 2, 15);
      ctx.fillRect(-4, -7, 8, 1);
      ctx.fillRect(-4, 8, 8, 1);
    } else if (a.tool === "RECTANGLE_DRAW" || a.tool === "IMAGE_REVEAL") {
      ctx.fillRect(-7, 0, 15, 1);
      ctx.fillRect(0, -7, 1, 15);
    }
    ctx.restore();
  }
  private tween(
    target: gsap.TweenTarget,
    vars: gsap.TweenVars,
    from?: gsap.TweenVars,
  ) {
    return new Promise<void>((resolve) => {
      const config = { ...vars, onComplete: resolve, onInterrupt: resolve };
      const tween = from
        ? gsap.fromTo(target, from, config)
        : gsap.to(target, config);
      this.finaleTweens.push(tween);
    });
  }
  finish(reason?: string) {
    if (this.cancelled) return;
    this.cancelled = true;
    clearTimeout(this.watchdog);
    clearTimeout(this.activeWatchdog);
    cancelAnimationFrame(this.raf);
    this.tour.stop();
    this.finaleTweens.forEach((t) => t.kill());
    this.finaleTweens = [];
    const replay = document.getElementById("replay-control");
    if (replay)
      gsap.set(replay, { clearProps: "transform,borderColor,clipPath" });
    this.viewport.scrollTop = 0;
    this.queue?.cancel();
    this.tasks.forEach(restoreBlueprint);
    this.active = [];
    this.replayBuild = undefined;
    this.lock.unlock();
    document.documentElement.classList.remove("preparing");
    this.ctx.clearRect(0, 0, innerWidth, innerHeight);
    this.completed = this.tasks.length;
    this.phase = reason ? "ERROR" : "LIVE";
    this.emit({
      phase: this.phase,
      completed: this.completed,
      total: this.tasks.length,
      agents: 0,
      speed: this.speed,
      section: this.section,
      visited: [...this.visited],
      error: reason,
      docked: this.docked,
      agentStates: this.agents.map((a) => ({
        id: a.id,
        kind: a.identity.kind,
        label: a.identity.label,
        status: a.docked
          ? "docked"
          : a.taskId
            ? "working"
            : a.docking ||
                this.phase === "AUTO_TOURING" ||
                this.phase === "RETURNING_TO_TOP"
              ? "moving"
              : "idle",
        tool: a.tool,
      })),
    });
  }
  dispose() {
    this.finish();
    this.disposed = true;
    this.resizeObserver.disconnect();
    this.audio.dispose();
  }
}
