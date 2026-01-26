"use client";

import { Handle, Position } from "reactflow";

export default function EditableNode({ data }: any) {
  return (
    <div className="bg-white border rounded px-2 py-1">
      <input
        className="nodrag text-sm outline-none"
        value={data.label}
        onChange={(e) => data.onChange(e.target.value)}
      />
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
