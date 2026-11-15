// Direction from the uploaded pointer artwork toward its tip.
export const NATIVE_TIP_ANGLE = -1.967357329491125;
export const shortestAngle = (from: number, to: number) =>
  Math.atan2(Math.sin(to - from), Math.cos(to - from));
export function turnPointer(
  current: number,
  vx: number,
  vy: number,
  dt: number,
  tool: string,
) {
  if (
    !Number.isFinite(dt) ||
    dt <= 0 ||
    !Number.isFinite(vx) ||
    !Number.isFinite(vy)
  )
    return current;
  const typing = tool === "TEXT_TYPE";
  if (!typing && Math.hypot(vx, vy) < 8) return current;
  const desired = typing
    ? Math.max(-0.18, Math.min(0.18, vx * 0.001))
    : Math.atan2(vy, vx) - NATIVE_TIP_ANGLE;
  const step = Math.min(dt, 0.05);
  const delta =
    shortestAngle(current, desired) * (1 - Math.exp(-step * (typing ? 12 : 9)));
  return current + Math.max(-step * 6, Math.min(step * 6, delta));
}
