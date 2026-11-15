import { describe, it, expect } from "vitest";
import { credentialGroups } from "../src/data/timeline";
import { agentIdentity } from "../src/animation/identities";
import { AudioEngine } from "../src/animation/AudioEngine";
describe("revision content", () => {
  it("groups credentials by actual date descending", () => {
    expect(credentialGroups.map((g) => g.year)).toEqual([2026, 2025, 2024]);
    expect(credentialGroups.flatMap((g) => g.entries)).toHaveLength(7);
    expect(
      credentialGroups.every((g) =>
        g.entries.every((e) => e.issueDate.startsWith(String(g.year))),
      ),
    ).toBe(true);
  });
  it("assigns persistent named agents and safe cursor fallback", () => {
    expect(agentIdentity(0).label).toBe("Builder");
    expect(agentIdentity(1).label).toBe("Designer");
    expect(agentIdentity(2).label).toBe("Assembler");
    expect(agentIdentity(0).asset).toBe("/cursors/pointer-agent-1.svg");
  });
  it("defaults sound on and safely reports blocked audio", async () => {
    const audio = new AudioEngine();
    expect(audio.enabled).toBe(true);
    expect(audio.running).toBe(false);
    expect(await audio.activate()).toBe(false);
    audio.dispose();
  });
});
