"use client";

import * as React from "react";
import { ArrowLeft, Download, ExternalLink, Menu } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/shell/app-shell";
import { ArtifactLink } from "@/components/shell/artifact-link";
import { CopyEmailButton } from "@/components/shell/copy-email-button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  SheetProvider,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ResumePositioningSwitch } from "./resume-positioning-switch";
import { ProfileVariantContext } from "@/components/shell/profile-variant-provider";
import type {
  ResumeAsset,
  ResumePositioning,
  ResumePositioningOption,
} from "@/types";

// PDFs live under public/ and are not Next.js routes. A next/link to them
// triggers a RSC prefetch (/Applied...pdf/__next._tree.txt) that 404s, so PDF
// addresses use plain anchors instead.
function PdfAnchor({
  href,
  className,
  download = false,
  children,
}: {
  href: string;
  className?: string;
  download?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      download={download || undefined}
      target="_blank"
      rel="noopener noreferrer"
      className={className}>
      {children}
    </a>
  );
}

interface ResumeViewerScreenProps {
  /** One validated resume entry per positioning, keyed by positioning id. */
  resumes: Record<ResumePositioning, ResumeAsset>;
  positioningOptions: readonly ResumePositioningOption[];
  defaultPositioning: ResumePositioning;
}

function ResumeRail({
  resume,
  fileExists,
}: {
  resume: ResumeAsset;
  fileExists: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 rounded-md border border-border bg-card p-6 text-card-foreground">
      <Link
        href="/"
        data-profile-link
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Systems Index
      </Link>
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs text-muted-foreground">
          DOCUMENT ASSET
        </span>
        <h2 className="text-2xl font-semibold tracking-tight">Resume PDF</h2>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          Direct static PDF access with zero lead-capture forms or email gates.
        </p>
      </div>
      <div className="flex min-w-0 flex-col gap-1 rounded border border-border bg-muted p-2 font-mono text-xs">
        <span className="break-all">{resume.fileName}</span>
        {fileExists && resume.lastUpdated && resume.pageCount && (
          <span className="text-muted-foreground">
            Updated {resume.lastUpdated} · {resume.pageCount} pages · Static
            Asset
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        {fileExists && (
          <PdfAnchor
            href={resume.pdfUrl}
            download
            className="flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90">
            <Download className="size-4" aria-hidden="true" />
            Download PDF
          </PdfAnchor>
        )}
        <CopyEmailButton email={resume.email} />
        <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-xs">
          <Link
            href={`mailto:${resume.email}`}
            className="rounded-sm border border-border bg-background px-2 py-1 text-foreground hover:bg-accent hover:text-accent-foreground">
            Email
          </Link>
          <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-secondary px-2 py-1 text-secondary-foreground [&_[data-slot=badge]]:bg-transparent [&_[data-slot=badge]]:p-0">
            <span>GitHub ·</span>
            {resume.github.state === "pending" ? (
              <span className="text-muted-foreground">Pending</span>
            ) : (
              <ArtifactLink artifact={resume.github} label="GitHub" />
            )}
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-secondary px-2 py-1 text-secondary-foreground [&_[data-slot=badge]]:bg-transparent [&_[data-slot=badge]]:p-0">
            <span>LinkedIn ·</span>
            {resume.linkedin.state === "pending" ? (
              <span className="text-muted-foreground">Pending</span>
            ) : (
              <ArtifactLink artifact={resume.linkedin} label="LinkedIn" />
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

function ResumeMobileHeader() {
  const [open, setOpen] = React.useState(false);

  const pageLinks: { label: string; href: string }[] = [
    { label: "Systems Index", href: "/" },
    { label: "Experience Timeline", href: "/experience" },
    { label: "Document Preview", href: "#pdf-frame" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background lg:hidden">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          data-profile-link
          className="inline-flex items-center gap-1.5 font-mono text-sm">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Systems Index
        </Link>
        <SheetProvider open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Open navigation menu">
              <Menu className="size-4" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent className="top-0 right-0 flex h-full w-72 max-w-[85vw] translate-y-0 flex-col gap-6 border-l border-border bg-card p-6 shadow-lg data-[state=open]:slide-in-from-right-0 sm:rounded-none">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <SheetTitle className="font-mono text-sm font-normal">
                Navigation
              </SheetTitle>
            </div>
            <nav aria-label="On this page" className="flex flex-col gap-4">
              {pageLinks.map((link) =>
                link.href.startsWith("/") ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-profile-link
                    onClick={() => setOpen(false)}
                    className="py-1 text-base hover:underline">
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="py-1 text-base hover:underline">
                    {link.label}
                  </a>
                ),
              )}
            </nav>
          </SheetContent>
        </SheetProvider>
      </div>
    </header>
  );
}

export function ResumeViewerScreen({
  resumes,
  positioningOptions,
  defaultPositioning,
}: ResumeViewerScreenProps) {
  // The active positioning comes from the shared provider (spec 0005 AC-5,
  // AC-6) so the header switch, the URL flag and this page agree. Outside a
  // provider (isolated component tests) the local default is the fallback.
  const provider = React.useContext(ProfileVariantContext);
  const [localPositioning, setLocalPositioning] = React.useState<ResumePositioning>(
    defaultPositioning,
  );
  const positioning = provider?.variant ?? localPositioning;
  const setPositioning = provider?.setVariant ?? setLocalPositioning;
  const resume = resumes[positioning];

  const rail = <ResumeRail resume={resume} fileExists />;

  return (
    <div id="top" className="min-h-screen lg:[&>div>aside]:w-[280px]">
      <ResumeMobileHeader />
      <AppShell rail={rail}>
        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Link href="/" data-profile-link className="hover:text-foreground">
                  Systems Index
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-foreground">resume</span>
              </nav>
              <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
                Resume Preview
              </h1>
            </div>
            <PdfAnchor
              href={resume.pdfUrl}
              className="inline-flex items-center justify-center gap-1.5 self-start rounded border border-border bg-secondary px-3.5 py-2 text-sm font-medium text-secondary-foreground hover:bg-accent hover:text-accent-foreground sm:self-auto">
              <ExternalLink className="size-4" aria-hidden="true" />
              Open in New Tab
            </PdfAnchor>
          </header>
          <ResumePositioningSwitch
            options={positioningOptions}
            active={positioning}
            onSelect={setPositioning}
            className="self-start"
          />
          <Card
            id="pdf-frame"
            className="scroll-mt-20 gap-0 rounded-md border border-border py-0 shadow-none ring-0">
            <CardHeader className="flex flex-row items-center justify-between gap-2 rounded-none border-b border-border bg-secondary px-6 py-2 font-mono text-xs text-secondary-foreground">
              <span className="mt-2 break-all">{resume.pdfUrl}</span>
              <span className="shrink-0 text-muted-foreground">
                Page 1 of {resume.pageCount}
              </span>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 p-6 md:p-12 md:px-10">
              <div
                className="relative w-full"
                style={{ height: "70vh", minHeight: "500px" }}>
                <object
                  data={resume.pdfUrl}
                  type="application/pdf"
                  className="h-full w-full border-0"
                  title="Resume PDF">
                  <p className="p-8 text-center text-muted-foreground">
                    Your browser does not support inline PDFs.{" "}
                    <PdfAnchor href={resume.pdfUrl} className="underline">
                      Open the PDF directly
                    </PdfAnchor>
                  </p>
                </object>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-between gap-2 rounded-none border-t border-border bg-secondary px-6 py-2 text-secondary-foreground">
              <span className="text-sm leading-relaxed text-muted-foreground">
                If your browser blocks inline PDF previews, open the static file
                directly.
              </span>
              <PdfAnchor
                href={resume.pdfUrl}
                className="font-mono text-xs text-foreground hover:underline">
                Open Static PDF →
              </PdfAnchor>
            </CardFooter>
          </Card>
        </div>
      </AppShell>
    </div>
  );
}
