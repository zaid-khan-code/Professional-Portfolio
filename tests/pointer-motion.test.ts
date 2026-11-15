import { describe, it, expect } from "vitest";
import {
  turnPointer,
  shortestAngle,
  NATIVE_TIP_ANGLE,
} from "../src/animation/PointerMotion";
import { agentIdentity } from "../src/animation/identities";
describe("pointer orientation", () => {
  it("turns toward motion smoothly without moving its hotspot", () => {
    const angle = turnPointer(0, 100, 0, 0.016, "pointer");
    expect(angle).toBeGreaterThan(0);
    expect(angle).toBeLessThan(0.15);
    let a = 0;
    for (let i = 0; i < 180; i++) a = turnPointer(a, 100, 0, 0.016, "pointer");
    expect(Math.abs(shortestAngle(a, -NATIVE_TIP_ANGLE))).toBeLessThan(0.01);
  });
  it("takes the shortest turn across the angle boundary and holds when still", () => {
    expect(
      Math.abs(shortestAngle(Math.PI - 0.02, -Math.PI + 0.02)),
    ).toBeLessThan(0.05);
    expect(turnPointer(1, 0, 0, 0.016, "pointer")).toBe(1);
  });
  it("settles to a restrained typing angle and rejects invalid frame input", () => {
    let a = 2;
    for (let i = 0; i < 200; i++) a = turnPointer(a, 50, 0, 0.016, "TEXT_TYPE");
    expect(Math.abs(a)).toBeLessThan(0.3);
    expect(turnPointer(1, 100, 0, NaN, "pointer")).toBe(1);
  });
});
it("has neutral role icons and distinct colors", () => {
  expect(agentIdentity(0).color).toBe("#66E0C2");
  for (let i = 0; i < 3; i++)
    expect(agentIdentity(i).icon).toMatch(/^\/agent-icons\//);
  expect(agentIdentity(1).color).toBe("#F3C56B");
  expect(agentIdentity(2).kind).toBe("assembler");
});
