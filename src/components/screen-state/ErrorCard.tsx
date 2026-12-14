"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ErrorCardProps {
  title?: string;
  message?: string;
  className?: string;
}

export function ErrorCard({
  title = "Something went wrong",
  message,
  className,
}: ErrorCardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-destructive bg-destructive/10 p-gutter-lg text-destructive",
        className
      )}
    >
      {title && (
        <h3 className="font-label text-label-lg mb-gutter-sm">{title}</h3>
      )}
      {message && <p className="font-body text-body-md">{message}</p>}
    </div>
  );
}
