import type { QueueTask } from "./ConstructionScheduler";
export type TaskType =
  | "RECTANGLE_DRAW"
  | "TEXT_TYPE"
  | "IMAGE_REVEAL"
  | "LINE_DRAW"
  | "GUIDE_CREATE"
  | "DUPLICATE"
  | "STYLE_APPLY"
  | "FINISH_TASK";
export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}
export interface Blueprint extends QueueTask {
  type: TaskType;
  node: HTMLElement;
  sectionId: string;
  bounds: Bounds;
  duration: number;
  agentId?: number;
  synthetic?: boolean;
  source?: Bounds;
  textSteps?: { path: string; x: number; y: number }[];
  original: {
    visibility: string;
    clipPath: string;
    filter: string;
    borderColor?: string;
    transform?: string;
    transformOrigin?: string;
  };
}
export type Phase =
  | "INITIALIZING"
  | "PREPARING"
  | "SWARM_INTRO"
  | "CONSTRUCTING"
  | "AUTO_TOURING"
  | "FINALIZING"
  | "RETURNING_TO_TOP"
  | "DOCKING_TO_REPLAY"
  | "LIVE"
  | "REPLAYING"
  | "ERROR";
export interface TourSnapshot {
  phase: Phase;
  completed: number;
  total: number;
  agents: number;
  speed: number;
  section: string;
  visited: string[];
  agentStates?: {
    id: number;
    kind: "builder" | "designer" | "assembler";
    label: string;
    status: "working" | "moving" | "idle" | "docked";
    tool: string;
  }[];
  error?: string;
  docked?: number;
}
export const isLive = (phase: Phase) => phase === "LIVE" || phase === "ERROR";
