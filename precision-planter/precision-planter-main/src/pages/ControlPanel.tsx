import { useState, useEffect, useCallback } from "react";
import {
  Play, Pause, Square, RotateCcw, ChevronRight,
  Crosshair, Sprout, Scissors, Eye, Navigation,
  AlertTriangle, CheckCircle2, Wifi, Battery, Thermometer,
  Droplets, MapPin, ArrowUp, ArrowDown, ArrowLeft, ArrowRight,
  Leaf, Settings, Radio, Zap
} from "lucide-react";
import { Link } from "react-router-dom";

type RobotMode = "idle" | "planting" | "weeding" | "scanning" | "returning";
type DetectedObject = { id: number; type: "crop" | "weed"; x: number; y: number; w: number; h: number; confidence: number };

const ControlPanel = () => {
  const [mode, setMode] = useState<RobotMode>("idle");
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] AgriBot v2.1 initialized",
    "[GPS] RTK fix acquired — accuracy ±1.8cm",
    "[VISION] AI model loaded — YOLOv8-Agri",
    "[SYSTEM] Awaiting operator command...",
  ]);
  const [detections, setDetections] = useState<DetectedObject[]>([]);
  const [robotPos, setRobotPos] = useState({ row: 0, col: 0 });
  const [fieldGrid, setFieldGrid] = useState<string[][]>(
    Array.from({ length: 10 }, () => Array.from({ length: 14 }, () => "pending"))
  );
  const [stats, setStats] = useState({ planted: 0, weeded: 0, scanned: 0, errors: 0 });
  const [battery, setBattery] = useState(94);
  const [speed, setSpeed] = useState(1.2);

  const addLog = useCallback((msg: string) => {
    setLogs((prev) => [...prev.slice(-50), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  }, []);

  // Simulate AI detections
  useEffect(() => {
    if (!isRunning || isPaused) return;
    const interval = setInterval(() => {
      const newDetections: DetectedObject[] = Array.from({ length: Math.floor(Math.random() * 4) + 2 }, (_, i) => ({
        id: Date.now() + i,
        type: Math.random() > 0.35 ? "crop" : "weed",
        x: 10 + Math.random() * 70,
        y: 10 + Math.random() * 65,
        w: 8 + Math.random() * 12,
        h: 8 + Math.random() * 12,
        confidence: 0.85 + Math.random() * 0.14,
      }));
      setDetections(newDetections);
      const weeds = newDetections.filter((d) => d.type === "weed").length;
      const crops = newDetections.filter((d) => d.type === "crop").length;
      if (weeds > 0) addLog(`[VISION] Detected ${weeds} weed(s), ${crops} crop(s) — processing`);
    }, 2000);
    return () => clearInterval(interval);
  }, [isRunning, isPaused, addLog]);

  // Simulate robot movement across field
  useEffect(() => {
    if (!isRunning || isPaused || mode === "idle") return;
    const interval = setInterval(() => {
      setRobotPos((prev) => {
        const newGrid = fieldGrid.map((r) => [...r]);
        newGrid[prev.row][prev.col] = mode === "planting" ? "planted" : mode === "weeding" ? "weeded" : "scanned";
        setFieldGrid(newGrid);

        setStats((s) => ({
          ...s,
          planted: s.planted + (mode === "planting" ? 1 : 0),
          weeded: s.weeded + (mode === "weeding" ? 1 : 0),
          scanned: s.scanned + (mode === "scanning" ? 1 : 0),
        }));
        setBattery((b) => Math.max(5, b - 0.15));
        setSpeed(+(0.8 + Math.random() * 0.6).toFixed(1));

        let nextCol = prev.col + 1;
        let nextRow = prev.row;
        if (nextCol >= 14) {
          nextCol = 0;
          nextRow = prev.row + 1;
          if (nextRow >= 10) {
            addLog(`[SYSTEM] Field pass complete — ${mode} finished`);
            setIsRunning(false);
            setMode("idle");
            return { row: 0, col: 0 };
          }
          addLog(`[NAV] Moving to row ${nextRow + 1}`);
        }
        return { row: nextRow, col: nextCol };
      });
    }, 600);
    return () => clearInterval(interval);
  }, [isRunning, isPaused, mode, fieldGrid, addLog]);

  const handleStart = (newMode: RobotMode) => {
    setMode(newMode);
    setIsRunning(true);
    setIsPaused(false);
    setRobotPos({ row: 0, col: 0 });
    setFieldGrid(Array.from({ length: 10 }, () => Array.from({ length: 14 }, () => "pending")));
    addLog(`[COMMAND] Starting ${newMode} mode`);
    addLog(`[NAV] Path planned — 10 rows × 14 cols`);
    addLog(`[MOTOR] Drive engaged at ${speed} km/h`);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
    addLog(isPaused ? "[COMMAND] Resumed operation" : "[COMMAND] Operation paused");
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setMode("idle");
    addLog("[COMMAND] Emergency stop — all systems halted");
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setMode("idle");
    setRobotPos({ row: 0, col: 0 });
    setFieldGrid(Array.from({ length: 10 }, () => Array.from({ length: 14 }, () => "pending")));
    setStats({ planted: 0, weeded: 0, scanned: 0, errors: 0 });
    setBattery(94);
    setDetections([]);
    setLogs(["[SYSTEM] System reset complete", "[SYSTEM] Awaiting operator command..."]);
  };

  const moveManual = (dir: string) => {
    setRobotPos((prev) => {
      const next = { ...prev };
      if (dir === "up" && prev.row > 0) next.row--;
      if (dir === "down" && prev.row < 9) next.row++;
      if (dir === "left" && prev.col > 0) next.col--;
      if (dir === "right" && prev.col < 13) next.col++;
      addLog(`[MANUAL] Move ${dir} → (${next.row}, ${next.col})`);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-dashboard">
      {/* Top bar */}
      <header className="bg-surface-dark border-b border-[hsl(var(--glow-green)/0.1)] px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-heading text-lg font-bold text-dashboard">AgriBot</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-surface-medium text-dashboard/50 ml-2">Control Panel</span>
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <span className="flex items-center gap-2 text-dashboard/50">
            <Wifi className="w-4 h-4 text-[hsl(var(--glow-green))]" /> Connected
          </span>
          <span className="flex items-center gap-2 text-dashboard/50">
            <Battery className="w-4 h-4" /> {battery.toFixed(0)}%
          </span>
          <span className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
            isRunning && !isPaused
              ? "bg-[hsl(var(--glow-green)/0.15)] text-[hsl(var(--glow-green))]"
              : isPaused
              ? "bg-yellow-500/15 text-yellow-400"
              : "bg-surface-medium text-dashboard/40"
          }`}>
            <span className={`w-2 h-2 rounded-full ${
              isRunning && !isPaused ? "bg-[hsl(var(--glow-green))] animate-pulse-green" : isPaused ? "bg-yellow-400" : "bg-dashboard/30"
            }`} />
            {isRunning && !isPaused ? `${mode.toUpperCase()}` : isPaused ? "PAUSED" : "IDLE"}
          </span>
        </div>
      </header>

      <div className="grid lg:grid-cols-[1fr_320px] gap-4 p-4 h-[calc(100vh-56px)]">
        {/* Main content */}
        <div className="grid grid-rows-[auto_1fr] gap-4 overflow-hidden">
          {/* Control bar */}
          <div className="bg-surface-dark rounded-xl border border-[hsl(var(--glow-green)/0.1)] p-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-dashboard/40 uppercase tracking-wider mr-2">Mode</span>
              {([
                { mode: "planting" as RobotMode, icon: Sprout, label: "Plant" },
                { mode: "weeding" as RobotMode, icon: Scissors, label: "Weed" },
                { mode: "scanning" as RobotMode, icon: Eye, label: "Scan" },
              ]).map((m) => (
                <button
                  key={m.mode}
                  onClick={() => handleStart(m.mode)}
                  disabled={isRunning}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-30 ${
                    mode === m.mode && isRunning
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface-medium text-dashboard/70 hover:text-dashboard hover:bg-surface-medium/80"
                  }`}
                >
                  <m.icon className="w-4 h-4" />
                  {m.label}
                </button>
              ))}

              <div className="w-px h-8 bg-[hsl(var(--glow-green)/0.1)] mx-2" />

              <span className="text-xs font-semibold text-dashboard/40 uppercase tracking-wider mr-2">Control</span>
              <button onClick={handlePause} disabled={!isRunning} className="p-2 rounded-lg bg-surface-medium text-dashboard/70 hover:text-dashboard disabled:opacity-30 transition-all">
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button onClick={handleStop} disabled={!isRunning} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-30 transition-all">
                <Square className="w-4 h-4" />
              </button>
              <button onClick={handleReset} className="p-2 rounded-lg bg-surface-medium text-dashboard/70 hover:text-dashboard transition-all">
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="ml-auto flex items-center gap-4 text-sm text-dashboard/50">
                <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> {speed} km/h</span>
                <span className="flex items-center gap-1"><Thermometer className="w-3 h-3" /> 24°C</span>
                <span className="flex items-center gap-1"><Droplets className="w-3 h-3" /> 42%</span>
              </div>
            </div>
          </div>

          {/* Main panels */}
          <div className="grid md:grid-cols-2 gap-4 overflow-hidden">
            {/* AI Vision Feed */}
            <div className="bg-surface-dark rounded-xl border border-[hsl(var(--glow-green)/0.1)] p-4 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[hsl(var(--glow-green))]" />
                  <span className="text-sm font-semibold text-dashboard">AI Vision Feed</span>
                </div>
                <span className="text-xs text-dashboard/30">Camera 1 — RGB</span>
              </div>
              <div className="flex-1 relative bg-surface-medium rounded-lg overflow-hidden min-h-[250px]">
                {/* Simulated camera view with crop rows */}
                <div className="absolute inset-0">
                  {/* Ground */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[hsl(130,30%,18%)] to-[hsl(30,20%,15%)]" />
                  {/* Crop rows */}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute h-full"
                      style={{ left: `${12 + i * 15}%`, width: "3px", background: "linear-gradient(to bottom, hsl(130,50%,30%), hsl(130,40%,20%))", opacity: 0.6 }}
                    />
                  ))}
                  {/* Scan line effect */}
                  {isRunning && !isPaused && (
                    <div className="absolute inset-x-0 h-0.5 bg-[hsl(var(--glow-green)/0.4)] animate-scan-line" />
                  )}
                </div>

                {/* Detection boxes */}
                {detections.map((d) => (
                  <div
                    key={d.id}
                    className={`absolute border-2 rounded-sm flex items-start ${
                      d.type === "crop"
                        ? "border-[hsl(var(--glow-green))]"
                        : "border-red-500"
                    }`}
                    style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%` }}
                  >
                    <span className={`text-[9px] font-bold px-1 leading-tight ${
                      d.type === "crop" ? "bg-[hsl(var(--glow-green))] text-[hsl(var(--hero-bg))]" : "bg-red-500 text-white"
                    }`}>
                      {d.type === "crop" ? "🌱" : "🌿"} {(d.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                ))}

                {/* Crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Crosshair className="w-8 h-8 text-[hsl(var(--glow-green)/0.3)]" />
                </div>

                {/* Stats overlay */}
                <div className="absolute bottom-2 left-2 right-2 flex justify-between text-[10px] font-mono text-dashboard/40">
                  <span>FPS: 30 | Model: YOLOv8-Agri</span>
                  <span>Latency: 12ms</span>
                </div>
              </div>
            </div>

            {/* Field Map + Path */}
            <div className="bg-surface-dark rounded-xl border border-[hsl(var(--glow-green)/0.1)] p-4 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[hsl(var(--glow-green))]" />
                  <span className="text-sm font-semibold text-dashboard">Field Navigation</span>
                </div>
                <span className="text-xs text-dashboard/30">Zone A3 — {stats.planted + stats.weeded + stats.scanned}/{10 * 14} cells</span>
              </div>
              <div className="flex-1 relative rounded-lg overflow-hidden min-h-[250px]">
                <div className="absolute inset-0 p-2">
                  {fieldGrid.map((row, ri) => (
                    <div key={ri} className="flex gap-[2px] mb-[2px]">
                      {row.map((cell, ci) => {
                        const isRobot = ri === robotPos.row && ci === robotPos.col;
                        return (
                          <div
                            key={ci}
                            className={`flex-1 aspect-square rounded-[2px] transition-all duration-200 flex items-center justify-center text-[8px] ${
                              isRobot
                                ? "bg-[hsl(var(--glow-green))] glow-green scale-125 z-10"
                                : cell === "planted"
                                ? "bg-primary/50"
                                : cell === "weeded"
                                ? "bg-orange-500/40"
                                : cell === "scanned"
                                ? "bg-blue-500/30"
                                : "bg-[hsl(var(--hero-foreground)/0.04)]"
                            }`}
                          >
                            {isRobot && "🤖"}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
                {/* Legend */}
                <div className="absolute bottom-2 left-2 flex flex-wrap gap-3 text-[10px] text-dashboard/50">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-primary/50" /> Planted</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-orange-500/40" /> Weeded</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-blue-500/30" /> Scanned</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[hsl(var(--glow-green))]" /> Robot</span>
                </div>
              </div>

              {/* Manual controls */}
              {!isRunning && (
                <div className="mt-3 flex items-center justify-center gap-1">
                  <span className="text-[10px] text-dashboard/30 mr-2">MANUAL</span>
                  <button onClick={() => moveManual("up")} className="p-1.5 rounded bg-surface-medium text-dashboard/50 hover:text-dashboard"><ArrowUp className="w-3 h-3" /></button>
                  <button onClick={() => moveManual("left")} className="p-1.5 rounded bg-surface-medium text-dashboard/50 hover:text-dashboard"><ArrowLeft className="w-3 h-3" /></button>
                  <button onClick={() => moveManual("down")} className="p-1.5 rounded bg-surface-medium text-dashboard/50 hover:text-dashboard"><ArrowDown className="w-3 h-3" /></button>
                  <button onClick={() => moveManual("right")} className="p-1.5 rounded bg-surface-medium text-dashboard/50 hover:text-dashboard"><ArrowRight className="w-3 h-3" /></button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-4 overflow-hidden">
          {/* Stats */}
          <div className="bg-surface-dark rounded-xl border border-[hsl(var(--glow-green)/0.1)] p-4">
            <div className="flex items-center gap-2 mb-3">
              <Radio className="w-4 h-4 text-[hsl(var(--glow-green))]" />
              <span className="text-sm font-semibold text-dashboard">Session Stats</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Planted", value: stats.planted, color: "text-[hsl(var(--glow-green))]" },
                { label: "Weeded", value: stats.weeded, color: "text-orange-400" },
                { label: "Scanned", value: stats.scanned, color: "text-blue-400" },
                { label: "Errors", value: stats.errors, color: "text-red-400" },
              ].map((s) => (
                <div key={s.label} className="bg-surface-medium rounded-lg p-3 text-center">
                  <div className={`font-heading text-xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-[10px] text-dashboard/40">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Decision Log */}
          <div className="bg-surface-dark rounded-xl border border-[hsl(var(--glow-green)/0.1)] p-4 flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <Settings className="w-4 h-4 text-[hsl(var(--glow-green))]" />
              <span className="text-sm font-semibold text-dashboard">System Log</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1 font-mono text-[11px] pr-1">
              {logs.map((log, i) => (
                <div
                  key={i}
                  className={`leading-relaxed ${
                    log.includes("[COMMAND]")
                      ? "text-[hsl(var(--glow-green))]"
                      : log.includes("ERROR") || log.includes("stop")
                      ? "text-red-400"
                      : log.includes("[VISION]")
                      ? "text-blue-400"
                      : log.includes("[NAV]")
                      ? "text-yellow-400/70"
                      : "text-dashboard/40"
                  }`}
                >
                  {log}
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-surface-dark rounded-xl border border-[hsl(var(--glow-green)/0.1)] p-4">
            <div className="space-y-2">
              <button
                onClick={() => { addLog("[NAV] Return to dock initiated"); setMode("returning"); }}
                disabled={!isRunning}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-medium text-sm text-dashboard/60 hover:text-dashboard disabled:opacity-30 transition-all"
              >
                <Navigation className="w-4 h-4" /> Return to Dock
              </button>
              <button
                onClick={() => addLog("[SYSTEM] Diagnostics — all systems nominal ✓")}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-medium text-sm text-dashboard/60 hover:text-dashboard transition-all"
              >
                <CheckCircle2 className="w-4 h-4" /> Run Diagnostics
              </button>
              <button
                onClick={handleStop}
                disabled={!isRunning}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 text-sm text-red-400 hover:bg-red-500/20 disabled:opacity-30 transition-all"
              >
                <AlertTriangle className="w-4 h-4" /> Emergency Stop
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
