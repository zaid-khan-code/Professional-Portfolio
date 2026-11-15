export interface AgentIdentity {
  kind: "builder" | "designer" | "assembler";
  icon: string;
  name: string;
  label: string;
  color: string;
  asset?: string;
  width: number;
  height: number;
  hotspotX: number;
  hotspotY: number;
}
const styles = [
  {
    kind: "builder" as const,
    name: "Builder",
    label: "Builder",
    color: "#66E0C2",
    variant: "builder",
    icon: "/agent-icons/builder.svg",
  },
  {
    kind: "designer" as const,
    name: "Designer",
    label: "Designer",
    color: "#F3C56B",
    variant: "designer",
    icon: "/agent-icons/designer.svg",
  },
  {
    kind: "assembler" as const,
    name: "Assembler",
    label: "Assembler",
    color: "#B8A1FF",
    variant: "assembler",
    icon: "/agent-icons/assembler.svg",
  },
];
const identities: AgentIdentity[] = styles.map((style) => ({
  ...style,
  width: 48,
  height: 48,
  hotspotX: 8,
  hotspotY: 15.5,
}));
const cursorColors = [
  "#66E0C2", "#F3C56B", "#B8A1FF", "#FF8EAD",
  "#72C7F7", "#E6E890", "#FFA875", "#9ADFA0",
  "#DAA4F1", "#8CE2E8", "#F5A6CF", "#C9D2E0",
];

export const agentIdentity = (index: number): AgentIdentity => ({
  ...identities[index % identities.length],
  color: cursorColors[index % cursorColors.length],
  asset: `/cursors/pointer-agent-${index % cursorColors.length + 1}.svg`,
  name:
    identities[index % identities.length].name +
    (index >= 3 ? " " + (Math.floor(index / 3) + 1) : ""),
});
