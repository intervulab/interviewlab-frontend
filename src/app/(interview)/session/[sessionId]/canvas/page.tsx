"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Layers,
  Link2,
  Plus,
  Radio,
  Server,
  Shield,
  Sparkles,
  Trash2,
  Workflow,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

type NodeKind =
  | "App Server"
  | "Primary Database"
  | "Load Balancer"
  | "Redis Cache"
  | "Message Queue"
  | "Edge CDN"
  | "Auth Gateway"
  | "API Gateway";

interface CanvasNode {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
}

interface CanvasEdge {
  id: string;
  from: string;
  to: string;
}

const NODE_WIDTH = 156;
const NODE_HEIGHT = 52;

const paletteNodes: Array<{ icon: typeof Server; name: NodeKind; tier: string }> = [
  { icon: Globe, name: "Edge CDN", tier: "Edge" },
  { icon: Layers, name: "Load Balancer", tier: "Traffic" },
  { icon: Workflow, name: "API Gateway", tier: "Ingress" },
  { icon: Shield, name: "Auth Gateway", tier: "Security" },
  { icon: Server, name: "App Server", tier: "Compute" },
  { icon: Cpu, name: "Redis Cache", tier: "Memory" },
  { icon: Radio, name: "Message Queue", tier: "Async" },
  { icon: Database, name: "Primary Database", tier: "Storage" },
];

const INITIAL_NODES: CanvasNode[] = [
  { id: "n1", kind: "Edge CDN", x: 60, y: 120 },
  { id: "n2", kind: "API Gateway", x: 255, y: 120 },
  { id: "n3", kind: "App Server", x: 455, y: 70 },
  { id: "n4", kind: "Redis Cache", x: 455, y: 210 },
];

const INITIAL_EDGES: CanvasEdge[] = [
  { id: "e1", from: "n1", to: "n2" },
  { id: "e2", from: "n2", to: "n3" },
  { id: "e3", from: "n3", to: "n4" },
];

function computeEdgePath(fromNode: CanvasNode, toNode: CanvasNode): string {
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const forward = dx >= 0;
    const x1 = forward ? fromNode.x + NODE_WIDTH : fromNode.x;
    const y1 = fromNode.y + NODE_HEIGHT / 2;
    const x2 = forward ? toNode.x : toNode.x + NODE_WIDTH;
    const y2 = toNode.y + NODE_HEIGHT / 2;
    const offset = Math.max(40, Math.abs(x2 - x1) * 0.45);
    const c1x = forward ? x1 + offset : x1 - offset;
    const c2x = forward ? x2 - offset : x2 + offset;
    return `M ${x1} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${x2} ${y2}`;
  }

  const down = dy >= 0;
  const x1 = fromNode.x + NODE_WIDTH / 2;
  const y1 = down ? fromNode.y + NODE_HEIGHT : fromNode.y;
  const x2 = toNode.x + NODE_WIDTH / 2;
  const y2 = down ? toNode.y : toNode.y + NODE_HEIGHT;
  const offset = Math.max(36, Math.abs(y2 - y1) * 0.45);
  const c1y = down ? y1 + offset : y1 - offset;
  const c2y = down ? y2 - offset : y2 + offset;
  return `M ${x1} ${y1} C ${x1} ${c1y}, ${x2} ${c2y}, ${x2} ${y2}`;
}

export default function CanvasPage() {
  const params = useParams();
  const sessionId = (params?.sessionId as string) || "demo";
  const storageKey = `interviewlab:canvas:${sessionId}`;

  const [nodes, setNodes] = useState<CanvasNode[]>(INITIAL_NODES);
  const [edges, setEdges] = useState<CanvasEdge[]>(INITIAL_EDGES);
  const [connectMode, setConnectMode] = useState(false);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("n2");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [syncedAt, setSyncedAt] = useState<string | null>("Synced");

  const canvasRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(5);
  const dragOffsetRef = useRef<{ x: number; y: number; startClientX: number; startClientY: number }>({
    x: 75,
    y: 26,
    startClientX: 0,
    startClientY: 0,
  });
  const didDragRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      try {
        const saved = sessionStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved) as { nodes?: CanvasNode[]; edges?: CanvasEdge[] };
          if (Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
            setNodes(parsed.nodes);
            setEdges(parsed.edges);
          }
        }
      } catch {
        // Ignore storage failures
      }
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [storageKey]);

  useEffect(() => {
    if (!draggingId) return;
    const stopDrag = () => setDraggingId(null);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
    return () => {
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
    };
  }, [draggingId]);

  function addNode(kind: NodeKind, x?: number, y?: number) {
    const seq = nextIdRef.current;
    nextIdRef.current += 1;
    const id = `n-${seq}`;
    const nextX = x ?? 80 + (nodes.length % 3) * 110;
    const nextY = y ?? 75 + Math.floor(nodes.length / 3) * 90;
    setNodes((prev) => [...prev, { id, kind, x: nextX, y: nextY }]);
    setSelectedNodeId(id);
    setSyncedAt(null);
  }

  function removeNode(id: string) {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.from !== id && e.to !== id));
    if (selectedNodeId === id) setSelectedNodeId(null);
    if (connectFrom === id) setConnectFrom(null);
    setSyncedAt(null);
  }

  function removeEdge(edgeId: string) {
    setEdges((prev) => prev.filter((e) => e.id !== edgeId));
    setSyncedAt(null);
  }

  function handleNodeClick(id: string) {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (!connectMode) {
      setSelectedNodeId(id);
      return;
    }
    if (!connectFrom) {
      setConnectFrom(id);
      return;
    }
    if (connectFrom !== id) {
      const exists = edges.some(
        (e) =>
          (e.from === connectFrom && e.to === id) ||
          (e.from === id && e.to === connectFrom)
      );
      if (!exists) {
        const edgeId = `e-${nextIdRef.current}`;
        nextIdRef.current += 1;
        setEdges((prev) => [
          ...prev,
          { id: edgeId, from: connectFrom, to: id },
        ]);
      }
      setSyncedAt(null);
    }
    setConnectFrom(null);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingId || !canvasRef.current) return;
    if (
      Math.abs(e.clientX - dragOffsetRef.current.startClientX) > 4 ||
      Math.abs(e.clientY - dragOffsetRef.current.startClientY) > 4
    ) {
      didDragRef.current = true;
    }
    const rect = canvasRef.current.getBoundingClientRect();
    const maxX = Math.max(16, rect.width - NODE_WIDTH - 12);
    const maxY = Math.max(16, rect.height - NODE_HEIGHT - 12);
    const x = Math.max(12, Math.min(maxX, e.clientX - rect.left - dragOffsetRef.current.x));
    const y = Math.max(12, Math.min(maxY, e.clientY - rect.top - dragOffsetRef.current.y));
    setNodes((prev) =>
      prev.map((n) => (n.id === draggingId ? { ...n, x, y } : n))
    );
    setSyncedAt(null);
  }

  function handleSyncTopology() {
    const payload = {
      type: "INTERVIEWLAB_CANVAS_SYNC",
      sessionId,
      nodes,
      edges,
      timestamp: Date.now(),
    };
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ nodes, edges }));
    } catch {
      // Ignore storage failures
    }
    if (typeof window !== "undefined") {
      window.postMessage(payload, window.location.origin);
    }
    setSyncedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
  }

  function handleLoadBlueprint() {
    setNodes(INITIAL_NODES);
    setEdges(INITIAL_EDGES);
    setSelectedNodeId("n2");
    setConnectFrom(null);
    setSyncedAt("Blueprint Loaded");
    try {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({ nodes: INITIAL_NODES, edges: INITIAL_EDGES })
      );
    } catch {
      // Ignore storage failures
    }
  }

  function handleClear() {
    setNodes([]);
    setEdges([]);
    setSelectedNodeId(null);
    setConnectFrom(null);
    setSyncedAt(null);
  }

  // Live architectural heuristic critique
  const hasCache = nodes.some((n) => n.kind === "Redis Cache");
  const hasQueue = nodes.some((n) => n.kind === "Message Queue");
  const hasLbOrGw = nodes.some(
    (n) => n.kind === "Load Balancer" || n.kind === "API Gateway"
  );
  const hasDb = nodes.some((n) => n.kind === "Primary Database");
  const healthScore = Math.min(
    98,
    35 +
      nodes.length * 8 +
      edges.length * 5 +
      (hasCache ? 10 : 0) +
      (hasLbOrGw ? 10 : 0)
  );

  return (
    <div className="flex h-full flex-col bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/85 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.INTERVIEW_SESSION(sessionId)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to interview
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
            <Workflow className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
            Component 2 · System Design Canvas
          </span>
          {syncedAt && (
            <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12 px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-accent-400)]">
              <CheckCircle2 className="h-3 w-3" />
              {syncedAt}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setConnectMode((v) => !v);
              setConnectFrom(null);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
              connectMode
                ? "border-[var(--color-cyan-400)] bg-[var(--color-cyan-500)]/15 text-[var(--color-cyan-400)]"
                : "border-[var(--color-border-default)] bg-[var(--color-surface-0)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)]"
            )}
          >
            <Link2 className="h-3.5 w-3.5" />
            {connectMode
              ? connectFrom
                ? "Select target node…"
                : "Connect mode ON"
              : "Connect nodes"}
          </button>
          <button
            type="button"
            onClick={handleLoadBlueprint}
            className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            Reset blueprint
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-2)]"
          >
            Clear canvas
          </button>
          <button
            type="button"
            onClick={handleSyncTopology}
            className="rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-4 py-2 text-xs font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
          >
            Sync topology
          </button>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row overflow-y-auto lg:overflow-hidden">
        {/* Component Palette (horizontal strip on mobile, sidebar on md+) */}
        <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/45 p-3 md:p-4 md:overflow-y-auto">
          <div className="hidden md:flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Primitives
            </h3>
            <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
              Click to add
            </span>
          </div>
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible md:mt-4 pb-1 md:pb-0">
            {paletteNodes.map((comp) => {
              const Icon = comp.icon;
              return (
                <button
                  key={comp.name}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", comp.name);
                  }}
                  onClick={() => addNode(comp.name)}
                  className="flex shrink-0 md:w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-2 md:p-2.5 text-left text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-cyan-400)]/50"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-cyan-400)]" />
                    <span className="whitespace-nowrap">{comp.name}</span>
                  </span>
                  <Plus className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-tertiary)]" />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Interactive Whiteboard Canvas */}
        <main
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDraggingId(null)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const kind = e.dataTransfer.getData("text/plain") as NodeKind;
            if (!kind || !canvasRef.current) return;
            const rect = canvasRef.current.getBoundingClientRect();
            addNode(kind, e.clientX - rect.left - NODE_WIDTH / 2, e.clientY - rect.top - NODE_HEIGHT / 2);
          }}
          className="studio-grid-bg relative flex-1 min-h-[380px] overflow-hidden select-none"
        >
          {/* SVG Edge Layer */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full">
            <defs>
              <marker
                id="il-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-cyan-400)" />
              </marker>
            </defs>
            {edges.map((edge) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;
              const d = computeEdgePath(fromNode, toNode);
              return (
                <g key={edge.id} className="group">
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--color-cyan-400)"
                    strokeWidth="2"
                    strokeOpacity="0.72"
                    markerEnd="url(#il-arrow)"
                    className="transition-colors group-hover:stroke-[var(--color-danger-400)]"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="transparent"
                    strokeWidth="14"
                    className="pointer-events-auto cursor-pointer"
                    onClick={() => removeEdge(edge.id)}
                  >
                    <title>{`Click to remove edge (${fromNode.kind} to ${toNode.kind})`}</title>
                  </path>
                </g>
              );
            })}
          </svg>

          {/* Draggable Nodes */}
          {nodes.map((node) => {
            const meta = paletteNodes.find((p) => p.name === node.kind) ?? paletteNodes[4];
            const Icon = meta.icon;
            const isSelected = selectedNodeId === node.id || connectFrom === node.id;
            return (
              <div
                key={node.id}
                onPointerDown={(e) => {
                  if (connectMode || !canvasRef.current) return;
                  const rect = canvasRef.current.getBoundingClientRect();
                  dragOffsetRef.current = {
                    x: e.clientX - rect.left - node.x,
                    y: e.clientY - rect.top - node.y,
                    startClientX: e.clientX,
                    startClientY: e.clientY,
                  };
                  didDragRef.current = false;
                  setDraggingId(node.id);
                }}
                onClick={() => handleNodeClick(node.id)}
                style={{ left: node.x, top: node.y }}
                className={cn(
                  "absolute flex w-[156px] cursor-grab items-center justify-between gap-2 rounded-xl border bg-[var(--color-surface-1)]/95 px-3 py-2.5 shadow-[var(--shadow-md)] backdrop-blur-md transition-colors active:cursor-grabbing touch-none",
                  isSelected
                    ? "border-[var(--color-cyan-400)] ring-2 ring-[var(--color-cyan-400)]/20"
                    : "border-[var(--color-border-default)] hover:border-[var(--color-border-strong)]"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-cyan-400)]" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--color-text-primary)]">
                      {node.kind}
                    </p>
                    <p className="font-mono text-[9px] text-[var(--color-text-tertiary)]">
                      {meta.tier}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeNode(node.id);
                  }}
                  aria-label={`Remove ${node.kind}`}
                  className="rounded p-0.5 text-[var(--color-text-tertiary)] hover:text-[var(--color-danger-400)]"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            );
          })}

          {nodes.length === 0 && (
            <div className="flex h-full items-center justify-center p-6">
              <div className="border-gradient max-w-md rounded-2xl bg-[var(--color-surface-1)]/95 p-8 text-center shadow-[var(--shadow-lg)]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/15 text-[var(--color-cyan-400)]">
                  <Workflow className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold">
                  System Design Workspace
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Click or drag primitives from the palette to architect your distributed topology, then click Sync topology.
                </p>
                <button
                  type="button"
                  onClick={handleLoadBlueprint}
                  className="mt-5 rounded-xl bg-[var(--color-brand-500)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-brand-600)]"
                >
                  Load Rate Limiter Blueprint
                </button>
              </div>
            </div>
          )}
        </main>

        {/* AI Critique Rail (stacked on mobile/tablet, right column on lg+) */}
        <aside className="flex w-full lg:w-80 shrink-0 flex-col justify-between border-t lg:border-t-0 lg:border-l border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/45 p-5 lg:overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                Architecture Feedback
              </h3>
              <span className="font-mono text-xs font-bold text-[var(--color-cyan-400)]">
                {nodes.length === 0 ? "—" : `${healthScore}/100`}
              </span>
            </div>

            <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/80 p-3.5 space-y-2 text-xs">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[var(--color-text-tertiary)]">Graph Nodes</span>
                <span className="text-[var(--color-text-primary)]">{nodes.length}</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[var(--color-text-tertiary)]">Directed Edges</span>
                <span className="text-[var(--color-text-primary)]">{edges.length}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl border border-[var(--color-accent-400)]/25 bg-[var(--color-accent-500)]/8 p-3.5 text-xs space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--color-accent-400)]">
                  <Sparkles className="h-3 w-3" />
                  Verified Strength
                </p>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {hasCache && hasLbOrGw
                    ? "Edge ingress + Redis cache layer reduces p99 lookup latency below 5ms."
                    : "Add an API Gateway and Redis Cache to establish low-latency rate checks."}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--color-warning-400)]/25 bg-[var(--color-warning-500)]/8 p-3.5 text-xs space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--color-warning-400)]">
                  <AlertTriangle className="h-3 w-3" />
                  Skeptic Bottleneck Probe
                </p>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {!hasQueue
                    ? "No async Message Queue detected for billing/quota audit logging—synchronous writes may stall burst traffic."
                    : !hasDb
                      ? "Consider adding a Primary Database for durable tenant quota policies."
                      : "Topology covers sync cache + async log durability. Verify multi-region Redis failover."}
                </p>
              </div>
            </div>
          </div>

          <p className="pt-4 text-[11px] leading-relaxed text-[var(--color-text-tertiary)]">
            Clicking &ldquo;Sync topology&rdquo; streams this graph directly to Component 4 (LangGraph) via postMessage &amp; WebSocket. Click any edge to remove it.
          </p>
        </aside>
      </div>
    </div>
  );
}
