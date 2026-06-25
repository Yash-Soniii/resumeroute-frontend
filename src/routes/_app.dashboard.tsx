import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Sparkles, TrendingUp, Briefcase } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/job-card";
import { matchedJobs, mockSkills, mockUser } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — ResumeRoute" }] }),
  component: Dashboard,
});

function Dashboard() {
  const stats = [
    { label: "Skills extracted", value: mockSkills.length, icon: Sparkles },
    { label: "Matched jobs", value: matchedJobs.length, icon: Briefcase },
    {
      label: "Top match",
      value: `${Math.max(...matchedJobs.map((j) => j.matchScore))}%`,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back, {mockUser.name.split(" ")[0]}
        </h1>
        <p className="text-sm text-muted-foreground">
          Here's what's new in your job search today.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-border bg-card p-4 shadow-card"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {s.label}
              </p>
              <s.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-semibold">{s.value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-lg border border-border bg-card p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">{mockUser.resumeFileName}</p>
              <p className="text-xs text-muted-foreground">
                Uploaded {mockUser.uploadedAt}
              </p>
            </div>
          </div>
          <Button variant="outline" asChild size="sm">
            <Link to="/upload">Update resume</Link>
          </Button>
        </div>
        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Extracted skills
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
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
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold">AI matched jobs</h2>
            <p className="text-sm text-muted-foreground">Ranked by relevance to your resume.</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/jobs">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {matchedJobs.slice(0, 4).map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      </section>
    </div>
  );
}
