import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Upload as UploadIcon, FileText, CheckCircle2, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockSkills } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/upload")({
  head: () => ({ meta: [{ title: "Upload resume — ResumeRoute" }] }),
  component: UploadPage,
});

function UploadPage() {
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const onFiles = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    setFile({ name: f.name, size: f.size });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
        <p className="text-sm text-muted-foreground">
          Upload a PDF — we'll extract your skills and use them to find matches.
        </p>
      </div>

      <section className="rounded-lg border border-border bg-card p-6 shadow-card">
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            onFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-16 text-center transition-colors ${
            dragOver
              ? "border-primary bg-accent"
              : "border-border bg-surface hover:bg-surface-hover"
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
            <UploadIcon className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-medium">
            Drag and drop your resume, or{" "}
            <span className="text-primary">browse files</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">PDF, up to 10 MB</p>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => onFiles(e.target.files)}
          />
        </label>

        {file && (
          <div className="mt-4 flex items-center justify-between rounded-md border border-border bg-surface px-4 py-3">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB · uploaded just now
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setFile(null)}
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </section>

      <section className="rounded-lg border border-border bg-card p-6 shadow-card">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-success" />
          <h2 className="text-sm font-semibold">Extracted skills</h2>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Pulled from your resume using AI. Edit anytime from your profile.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {mockSkills.map((s) => (
            <Badge
              key={s}
              variant="secondary"
              className="bg-accent text-primary hover:bg-accent"
            >
              {s}
            </Badge>
          ))}
        </div>
      </section>
    </div>
  );
}
