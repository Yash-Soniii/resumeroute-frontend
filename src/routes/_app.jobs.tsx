import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { JobCard } from "@/components/job-card";
import { allJobs, matchedJobs } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/jobs")({
  head: () => ({ meta: [{ title: "Jobs — ResumeRoute" }] }),
  component: JobsPage,
});

function JobsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Jobs</h1>
          <p className="text-sm text-muted-foreground">
            Curated matches from your resume, plus the open market.
          </p>
        </div>
        <div className="flex w-full max-w-md items-center gap-2 sm:w-auto">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search job titles or companies" className="pl-9" />
          </div>
          <Button variant="outline" size="icon" aria-label="Filters">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-lg font-semibold">AI matched jobs</h2>
          <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-primary">
            {matchedJobs.length}
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {matchedJobs.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <h2 className="text-lg font-semibold">Browse all jobs</h2>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {allJobs.length}
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {allJobs.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      </section>
    </div>
  );
}
