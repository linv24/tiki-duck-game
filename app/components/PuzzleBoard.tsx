"use client";

import React, { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  Handle,
  Position,
  addEdge,
  Connection,
  Edge,
  Node,
  NodeProps,
  useEdgesState,
  useNodesState,
  NodeResizer,
} from "reactflow";
import "reactflow/dist/style.css";

/* =======================
   Types
======================= */

type NodeKind = "tiki" | "movie" | "song" | "band" | "performer";
type Shape = "oval" | "circle" | "triangle" | "diamond" | "square";

export type PuzzleNodeData = {
  kind: NodeKind;
  shape: Shape;
  text: string;
  isBlank: boolean;
  onChangeText: (id: string, value: string) => void;
};

/* =======================
   Config
======================= */

const KIND_CONFIG: Record<
  NodeKind,
  {
    buttonLabel: string;
    shape: Shape;
    defaultText: string;
    defaultSize: { w: number; h: number };
  }
> = {
  tiki: {
    buttonLabel: "Add tiki reference",
    shape: "oval",
    defaultText: "New tiki reference",
    defaultSize: { w: 220, h: 95 },
  },
  movie: {
    buttonLabel: "Add Movie/TV",
    shape: "circle",
    defaultText: "New movie/TV",
    defaultSize: { w: 160, h: 160 },
  },
  song: {
    buttonLabel: "Add song",
    shape: "triangle",
    defaultText: "New song",
    defaultSize: { w: 210, h: 150 },
  },
  band: {
    buttonLabel: "Add band/group",
    shape: "diamond",
    defaultText: "New band/group",
    defaultSize: { w: 180, h: 130 },
  },
  performer: {
    buttonLabel: "Add performer",
    shape: "square",
    defaultText: "New performer",
    defaultSize: { w: 220, h: 115 },
  },
};

/* =======================
   SVG Shapes
======================= */

function viewBoxFor(shape: Shape) {
  return shape === "circle" ? "0 0 120 120" : "0 0 200 120";
}

function ShapeSvg({
  shape,
  isBlank,
  isSelected,
}: {
  shape: Shape;
  isBlank: boolean;
  isSelected: boolean;
}) {
  const strokeWidth = isSelected ? 3 : 2;
  const dash = isBlank ? "6 5" : "0";

  return (
    <svg width="100%" height="100%" viewBox={viewBoxFor(shape)} preserveAspectRatio="none">
      {shape === "oval" && (
        <rect
          x="8"
          y="20"
          width="184"
          height="80"
          rx="40"
          ry="40"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
        />
      )}

      {shape === "square" && (
        <rect
          x="8"
          y="8"
          width="184"
          height="104"
          rx="6"
          ry="6"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
        />
      )}

      {shape === "diamond" && (
        <polygon
          points="100,8 192,60 100,112 8,60"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
        />
      )}

      {shape === "triangle" && (
        <polygon
          points="100,8 192,112 8,112"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
        />
      )}

      {shape === "circle" && (
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
        />
      )}
    </svg>
  );
}

/* =======================
   Custom Node
======================= */

function ShapeNode({ id, data, selected }: NodeProps<PuzzleNodeData>) {
  return (
    <div className="relative w-full h-full">
      <NodeResizer
        isVisible={!!selected}
        minWidth={120}
        minHeight={70}
        keepAspectRatio={data.shape === "circle"}
      />

      <ShapeSvg shape={data.shape} isBlank={data.isBlank} isSelected={!!selected} />

      {data.isBlank && (
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center">
          ?
        </div>
      )}

      {/* Centered text (Google Docs-style), multi-line via Enter */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 pointer-events-auto flex items-center justify-center"
          style={{
            transform: "translate(-50%, -50%)",
            width:
              data.shape === "circle"
                ? "68%"
                : data.shape === "diamond"
                ? "62%"
                : data.shape === "triangle"
                ? "62%"
                : "78%",
            height:
              data.shape === "circle"
                ? "68%"
                : data.shape === "diamond"
                ? "55%"
                : data.shape === "triangle"
                ? "45%"
                : "60%",
            marginTop: data.shape === "triangle" ? "10%" : "0%",
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <textarea
              className="
                nodrag nowheel
                w-full
                text-sm text-center
                outline-none bg-transparent text-black
                resize-none
                leading-snug
                overflow-hidden
                break-words
                whitespace-pre-wrap
              "
              value={data.text}
              onChange={(e) => data.onChangeText(id, e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      </div>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { shapeNode: ShapeNode };

/* =======================
   PuzzleBoard (Admin)
======================= */

export default function PuzzleBoard() {
  /**
   * ✅ CRITICAL FIX:
   * useNodesState<T>() takes T = your *node data type*
   * NOT Node<T>.
   */
  const [nodes, setNodes, onNodesChange] = useNodesState<PuzzleNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  const onChangeText = useCallback(
    (id: string, value: string) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, text: value } } : n))
      );
    },
    [setNodes]
  );

  const addKindNode = useCallback(
    (kind: NodeKind) => {
      const cfg = KIND_CONFIG[kind];
      const id = crypto.randomUUID();

      setNodes((nds) => {
        const newNode: Node<PuzzleNodeData> = {
          id,
          type: "shapeNode",
          position: { x: 120 + nds.length * 30, y: 120 + nds.length * 30 },
          style: { width: cfg.defaultSize.w, height: cfg.defaultSize.h },
          data: {
            kind,
            shape: cfg.shape,
            text: cfg.defaultText,
            isBlank: false,
            onChangeText,
          },
        };

        return [...nds, newNode];
      });

      setSelectedNodeId(id);
    },
    [onChangeText, setNodes]
  );

  const selectedNode = useMemo(
    () => (selectedNodeId ? nodes.find((n) => n.id === selectedNodeId) ?? null : null),
    [nodes, selectedNodeId]
  );

  const setSelectedBlank = (isBlank: boolean) => {
    if (!selectedNodeId) return;
    setNodes((nds) =>
      nds.map((n) => (n.id === selectedNodeId ? { ...n, data: { ...n.data, isBlank } } : n))
    );
  };

  const setSelectedText = (text: string) => {
    if (!selectedNodeId) return;
    setNodes((nds) =>
      nds.map((n) => (n.id === selectedNodeId ? { ...n, data: { ...n.data, text } } : n))
    );
  };

  const onSave = () => {
    // TODO: wire to backend / JSON export later
    console.log("Save clicked (not wired yet).");
  };

  const kindLabel = (kind?: NodeKind) => {
    if (!kind) return "";
    if (kind === "tiki") return "Tiki reference";
    if (kind === "movie") return "Movie/TV";
    if (kind === "song") return "Song";
    if (kind === "band") return "Band/Group";
    return "Performer";
  };

  return (
    <div className="min-h-screen bg-white grid grid-cols-1 md:grid-cols-[1fr_320px] gap-4 p-4">
      {/* LEFT: editor */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(KIND_CONFIG) as NodeKind[]).map((kind) => (
            <button
              key={kind}
              className="px-3 py-1 border rounded text-black bg-white"
              onClick={() => addKindNode(kind)}
            >
              {KIND_CONFIG[kind].buttonLabel}
            </button>
          ))}

          <div className="flex-1" />

          <button
            className="px-3 py-1 border rounded text-black bg-white"
            onClick={onSave}
            title="Not wired yet"
          >
            Save
          </button>
        </div>

        <div className="w-full h-[650px] border rounded bg-white">
          <ReactFlow
            nodeTypes={nodeTypes}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onPaneClick={() => setSelectedNodeId(null)}
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>
      </div>

      {/* RIGHT: inspector */}
      <aside className="border rounded p-3 h-fit bg-white text-black">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold">Inspector</h2>
          {selectedNode && (
            <button
              className="text-sm px-2 py-1 border rounded bg-white"
              onClick={() => setSelectedNodeId(null)}
            >
              Close
            </button>
          )}
        </div>

        {!selectedNode ? (
          <p className="text-sm text-gray-600">Click a node to edit settings.</p>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="text-sm">
              <div className="text-gray-600">Type</div>
              <div className="font-medium">{kindLabel(selectedNode.data.kind)}</div>
            </div>

            <div>
              <label className="text-sm text-gray-600">Text (admin answer)</label>
              <textarea
                className="mt-1 w-full border rounded px-2 py-1 text-sm text-black resize-y bg-white"
                rows={3}
                value={selectedNode.data.text}
                onChange={(e) => setSelectedText(e.target.value)}
              />
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                className="mt-1"
                checked={selectedNode.data.isBlank}
                onChange={(e) => setSelectedBlank(e.target.checked)}
              />
              <div className="text-sm">
                <div className="font-medium">Answer required (blank for players)</div>
                <div className="text-gray-600">
                  {selectedNode.data.isBlank
                    ? "Players will see this as a blank."
                    : "Players will see this pre-filled."}
                </div>
              </div>
            </div>

            <div className="text-xs text-gray-500 border-t pt-2">
              Tip: press Enter for new lines. Resize the node if text feels tight.
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
