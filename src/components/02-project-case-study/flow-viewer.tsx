"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { FlowLayer, SystemFlowNode } from "@/types";

export interface FlowViewerProps {
  nodes: SystemFlowNode[];
  selectedNodeId?: string;
  onSelectFlowNode?: (nodeId: string) => void;
}

const layerLabels: Record<FlowLayer, string> = {
  client: "Client",
  api: "API",
  queue: "Queue",
  ai: "AI Worker",
  db: "Database",
};

export function FlowViewer({
  nodes,
  selectedNodeId,
  onSelectFlowNode,
}: FlowViewerProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | null>(
    null,
  );

  const selectedId = internalSelected ?? selectedNodeId ?? nodes[0]?.id ?? "";
  const selected =
    nodes.find((node) => node.id === selectedId) ?? nodes[0] ?? null;

  const handleSelect = (nodeId: string) => {
    setInternalSelected(nodeId);
    onSelectFlowNode?.(nodeId);
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6">
      <p className="font-mono text-xs leading-5 text-muted-foreground">
        Click any node to inspect its data contract and failure handling.
      </p>
      <div className="w-full overflow-x-auto pb-2">
        <div className="inline-flex min-w-max items-center gap-2 p-1">
          {nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              {index > 0 && (
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              )}
              <button
                type="button"
                aria-pressed={selected?.id === node.id}
                onClick={() => handleSelect(node.id)}
                className={cn(
                  "flex min-w-36 flex-col gap-1 rounded border bg-background p-4 text-left transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  selected?.id === node.id && "border-primary bg-secondary",
                )}
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {layerLabels[node.layer]}
                </span>
                <span className="text-sm font-medium">{node.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>
      {selected && (
        <div className="flex flex-col gap-1 rounded border border-border bg-muted p-4">
          <p className="font-mono text-xs leading-5">
            LAYER: {layerLabels[selected.layer]} · {selected.label}
          </p>
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            {selected.detail}
          </p>
        </div>
      )}
    </div>
  );
}
