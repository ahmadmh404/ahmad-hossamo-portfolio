"use client";

import * as React from "react";
import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SystemFlowNode, TradeOff } from "@/types";
import { FlowViewer } from "./flow-viewer";

export interface InspectionPanelProps {
  nodes: SystemFlowNode[];
  tradeOffs: TradeOff[];
  codeSlot: ReactNode;
  proseSlot: ReactNode;
  sectionIds: string[];
}

export function InspectionPanel({
  nodes,
  tradeOffs,
  codeSlot,
  proseSlot,
  sectionIds,
}: InspectionPanelProps) {
  const [tab, setTab] = React.useState("details");

  React.useEffect(() => {
    const jumpToSection = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id || !sectionIds.includes(id)) {
        return;
      }
      setTab("details");
      window.requestAnimationFrame?.(() => {
        document.getElementById(id)?.scrollIntoView?.();
      });
    };

    jumpToSection();
    window.addEventListener("hashchange", jumpToSection);
    return () => window.removeEventListener("hashchange", jumpToSection);
  }, [sectionIds]);
  return (
    <section
      id="inspection-panel"
      aria-labelledby="inspection-heading"
      className="scroll-mt-20 overflow-hidden rounded-md border border-border bg-card text-card-foreground"
    >
      <h2 id="inspection-heading" className="sr-only">
        Interactive System Inspection
      </h2>
      <Tabs value={tab} onValueChange={setTab} className="gap-0">
        <div className="flex items-center gap-2 px-4 pt-4 sm:px-6">
          <TabsList
            aria-label="System Inspection Views"
            className="thin-scrollbar h-auto min-w-0 flex-1 flex-nowrap justify-start gap-1 overflow-x-auto p-0"
          >
            <TabsTrigger
              value="details"
              className="h-auto shrink-0 rounded-none border-b-2 border-border px-3 py-2 font-label text-label-lg text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Problem, Failures &amp; Data
            </TabsTrigger>
            <TabsTrigger
              value="diagram"
              className="h-auto shrink-0 rounded-none border-b-2 border-border px-3 py-2 font-label text-label-lg text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              System Flow Diagram
            </TabsTrigger>
            <TabsTrigger
              value="tradeoffs"
              className="h-auto shrink-0 rounded-none border-b-2 border-border px-3 py-2 font-label text-label-lg text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Trade-Offs &amp; Failure Modes
            </TabsTrigger>
            <TabsTrigger
              value="code"
              className="h-auto shrink-0 rounded-none border-b-2 border-border px-3 py-2 font-label text-label-lg text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Implementation Snippet
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="details">{proseSlot}</TabsContent>
        <TabsContent value="diagram">
          <FlowViewer nodes={nodes} />
        </TabsContent>
        <TabsContent
          value="tradeoffs"
          className="flex flex-col gap-4 p-4 sm:p-6"
        >
          {tradeOffs.map((item, index) => (
            <article
              key={`${item.decision}-${index}`}
              className="flex flex-col gap-1 rounded-md border border-border p-4"
            >
              <span className="font-mono text-xs text-muted-foreground">
                DECISION {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-medium">{item.decision}</h3>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                {item.reasoning}
              </p>
              <div className="pt-1">
                <span className="inline-flex rounded-sm bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground">
                  Prevents: {item.failureModePrevented}
                </span>
              </div>
            </article>
          ))}
        </TabsContent>
        <TabsContent value="code" className="flex flex-col gap-2 p-4 sm:p-6">
          {codeSlot}
        </TabsContent>
      </Tabs>
    </section>
  );
}
