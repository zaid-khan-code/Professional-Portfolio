import { turnPointer } from "./PointerMotion";
import { agentIdentity } from "./identities";
export interface Vector {
  x: number;
  y: number;
}
export class CursorAgent {
  identity: ReturnType<typeof agentIdentity>;
  angle = 0;
  private sampledX = 0;
  private sampledY = 0;
  private headingVx = 0;
  private headingVy = 0;
  scale = 1;
  docked = false;
  docking = false;
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
  target: Vector = { x: 0, y: 0 };
  tool = "pointer";
  taskId?: string;
  constructor(
    readonly id: number,
    readonly color: string,
    width: number,
    height: number,
  ) {
    this.identity = agentIdentity(id);
    this.color = this.identity.color;
    this.x = width * 0.5 + Math.cos(id) * 80;
    this.y = height * 0.4 + Math.sin(id) * 60;
    this.sampledX = this.x;
    this.sampledY = this.y;
  }
  orient(dt: number) {
    if (dt <= 0) return;
    const weight = 1 - Math.exp(-dt * 14);
    this.headingVx += ((this.x - this.sampledX) / dt - this.headingVx) * weight;
    this.headingVy += ((this.y - this.sampledY) / dt - this.headingVy) * weight;
    this.sampledX = this.x;
    this.sampledY = this.y;
    this.angle = turnPointer(
      this.angle,
      this.headingVx,
      this.headingVy,
      dt,
      this.tool,
    );
  }
  move(dt: number, agents: CursorAgent[], precise: boolean) {
    let sx = 0,
      sy = 0,
      ax = 0,
      ay = 0,
      cx = 0,
      cy = 0,
      n = 0;
    if (!precise)
      for (const other of agents) {
        if (other === this) continue;
        const dx = this.x - other.x,
          dy = this.y - other.y,
          d = Math.hypot(dx, dy);
        if (d < 48 && d > 0) {
          sx += (dx / (d * d)) * 160;
          sy += (dy / (d * d)) * 160;
        }
        if (d < 150) {
          ax += other.vx;
          ay += other.vy;
          cx += other.x;
          cy += other.y;
          n++;
        }
      }
    const gain = precise ? 24 : 6;
    this.vx += (this.target.x - this.x) * gain * dt + sx * dt;
    this.vy += (this.target.y - this.y) * gain * dt + sy * dt;
    if (n) {
      this.vx += (ax / n - this.vx) * dt * 0.5 + (cx / n - this.x) * dt * 0.2;
      this.vy += (ay / n - this.vy) * dt * 0.5 + (cy / n - this.y) * dt * 0.2;
    }
    const drag = Math.exp(-(precise ? 10 : 4) * dt);
    this.vx *= drag;
    this.vy *= drag;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }
}
