"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

type CopyState = "idle" | "copied" | "blocked";

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [state, setState] = React.useState<CopyState>("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const handleCopy = async () => {
    clearTimer();

    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof navigator.clipboard.writeText !== "function"
    ) {
      setState("blocked");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      setState("blocked");
      return;
    }

    setState("copied");
    timerRef.current = setTimeout(() => {
      setState("idle");
      timerRef.current = null;
    }, 2000);
  };

  if (state === "blocked") {
    return (
      <div
        className={cn("flex w-full flex-wrap items-center gap-2", className)}
      >
        <span className="min-w-0 break-all font-mono text-sm text-foreground select-all">
          {email}
        </span>
        <Button
          type="button"
          variant="secondary"
          onClick={handleCopy}
          className="h-9"
        >
          <Copy className="size-4" aria-hidden="true" />
          <span>Copy Email</span>
        </Button>
      </div>
    );
  }

  const isCopied = state === "copied";

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="secondary"
            onClick={handleCopy}
            aria-live="polite"
            className={cn("h-9 w-full space-x-2", className)}
          >
            {isCopied ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            <span>{isCopied ? "Copied" : "Copy Email"}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          {isCopied ? "Copied" : "Copy email address"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
