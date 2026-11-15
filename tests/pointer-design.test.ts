import { it, expect } from "vitest";
import { agentIdentity } from "../src/animation/identities";

it("uses one pointer shape and hotspot with twelve distinct colors", () => {
  const agents = Array.from({ length: 12 }, (_, index) => agentIdentity(index));
  expect(new Set(agents.map(agent => agent.color)).size).toBe(12);
  for (const agent of agents) {
    expect(agent.asset).toMatch(/^\/cursors\/pointer-agent-\d+\.svg$/);
    expect(agent.hotspotX).toBe(8);
    expect(agent.hotspotY).toBe(15.5);
  }
});
