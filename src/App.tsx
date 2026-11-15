import { AgentRoster } from "./components/AgentRoster";
import { useEffect, useRef, useState } from "react";
import { Portfolio, ProjectDialog } from "./components/Portfolio";
import { SwarmEngine } from "./animation/SwarmEngine";
import { useLiveExperience } from "./animation/useLiveExperience";
import { isLive, type TourSnapshot } from "./animation/types";
import { defaults } from "./data/content";
const initial: TourSnapshot = {
  phase: "INITIALIZING",
  completed: 0,
  total: 0,
  agents: 0,
  speed: 1,
  section: "home",
  visited: [],
  docked: 0,
};
export default function App() {
  const viewport = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<SwarmEngine | null>(null),
    history = useRef<string[]>([]);
  const [snapshot, setSnapshot] = useState(initial),
    [run, setRun] = useState(0),
    [project, setProject] = useState<(typeof defaults.projects)[number] | null>(
      null,
    ),
    [, refreshAudio] = useState(0);
  const live = isLive(snapshot.phase),
    docking = snapshot.phase === "DOCKING_TO_REPLAY";
  useLiveExperience(viewport, live);
  useEffect(() => {
    const root = viewport.current!,
      layer = canvas.current!,
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = (state: TourSnapshot) => {
      if (history.current.at(-1) !== state.phase)
        history.current.push(state.phase);
      setSnapshot(state);
    };
    if (motion.matches) {
      root.inert = false;
      root.scrollTop = 0;
      document.documentElement.classList.remove("preparing");
      update({ ...initial, phase: "LIVE" });
      return;
    }
    let current: SwarmEngine;
    try {
      current = new SwarmEngine(root, layer, update);
      engine.current = current;
      void current.start();
    } catch (e) {
      root.inert = false;
      root.scrollTop = 0;
      document.documentElement.classList.remove("preparing");
      update({ ...initial, phase: "ERROR", error: String(e) });
      return;
    }
    const gesture = (event: Event) => {
      if ((event.target as Element)?.closest?.(".sound-control,.skip-intro"))
        return;
      if (current.audio.enabled && !current.audio.running)
        void current.audio.activate().then(() => refreshAudio((n) => n + 1));
    };
    const change = () => {
      if (motion.matches) current.finish();
    };
    window.addEventListener("pointerdown", gesture, { capture: true });
    window.addEventListener("keydown", gesture, { capture: true });
    motion.addEventListener("change", change);
    return () => {
      window.removeEventListener("pointerdown", gesture, { capture: true });
      window.removeEventListener("keydown", gesture, { capture: true });
      motion.removeEventListener("change", change);
      current.dispose();
      engine.current = null;
    };
  }, [run]);
  function replay() {
    setProject(null);
    engine.current?.dispose();
    history.current = [];
    setSnapshot({ ...initial, phase: "REPLAYING" });
    document.documentElement.classList.add("preparing");
    setRun((r) => r + 1);
  }
  function skip() {
    engine.current?.finish();
    viewport.current!.inert = false;
    viewport.current!.scrollTop = 0;
    document.documentElement.classList.remove("preparing");
    setSnapshot((s) => ({ ...s, phase: "LIVE" }));
  }
  const audio = engine.current?.audio;
  const soundLabel =
    audio?.enabled === false
      ? "Sound off"
      : audio?.running
        ? "Sound on"
        : "Sound on — tap to enable";
  return (
    <>
      <div
        className="tour-viewport"
        ref={viewport}
        data-tour-state={snapshot.phase}
        data-visited={snapshot.visited.join(",")}
        data-completed={snapshot.completed}
        data-total={snapshot.total}
        data-docked={snapshot.docked || 0}
        data-phase-history={history.current.join(",")}
      >
        <Portfolio onProject={setProject} onReplay={replay} />
      </div>
      <canvas
        className="construction-canvas"
        ref={canvas}
        aria-hidden="true"
        aria-label="Simulated construction agents: Codex, Claude Code and Gemini"
      />
      {snapshot.phase==="SWARM_INTRO"&&<div className="swarm-loading" role="status"><strong>Preparing the canvas</strong><span>Your portfolio is taking shape</span></div>}
      {!live && (
        <>
          <div className="ruler" />
          <div className="ruler vertical" />
          <div
            className={
              "construction-toolbar" + (docking ? " docking-controls" : "")
            }
            role="region"
            aria-label="Construction controls"
          >
            <AgentRoster agents={snapshot.agentStates || []} />
            <span className="toolbar-count">
              <b>{snapshot.agents}</b> <span className="agent-count-label">agents</span>
            </span>
            <span data-testid="layers">
              {snapshot.completed} / {snapshot.total} layers
            </span>
            <progress
              value={snapshot.completed}
              max={snapshot.total || 1}
              aria-label="Construction progress"
            />
            <span className="tour-status">
              {snapshot.phase === "RETURNING_TO_TOP"
                ? "Returning"
                : docking
                  ? "Docking"
                  : (snapshot.phase === "PREPARING" || snapshot.phase === "SWARM_INTRO")
                    ? "Preparing"
                    : "Touring"}
            </span>
            <select
              aria-label="Tour speed"
              value={snapshot.speed}
              onChange={(e) => engine.current?.setSpeed(Number(e.target.value))}
            >
              {[1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n}×
                </option>
              ))}
            </select>
            <button
              className="sound-control"
              title={soundLabel}
              aria-label={soundLabel}
              aria-pressed={audio?.enabled !== false}
              onClick={async () => {
                if (audio) {
                  if (audio.enabled && !audio.running) await audio.activate();
                  else await audio.toggle();
                  refreshAudio((n) => n + 1);
                }
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>{audio?.enabled===false?<path d="m16 9 5 6m0-6-5 6"/>:<><path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>{!audio?.running&&<circle cx="20" cy="4" r="2" fill="currentColor" stroke="none"/>}</>}</svg>
            </button>
            <button className="skip-intro" onClick={skip} aria-label="Skip Intro" title="Skip Intro">×</button>
          </div>
        </>
      )}
      {(live || docking) && (
        <div className="live-controls">
          <button
            id="replay-control"
            onClick={replay}
            disabled={!live}
            data-docked={snapshot.docked || 0}
          >
            ↻ Replay
          </button>
        </div>
      )}
      {snapshot.error && (
        <span role="status" className="sr-only">
          {snapshot.error}
        </span>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {live ? "Portfolio ready. Scrolling and interactions unlocked." : ""}
      </span>
      {project && (
        <ProjectDialog project={project} onClose={() => setProject(null)} />
      )}
    </>
  );
}

