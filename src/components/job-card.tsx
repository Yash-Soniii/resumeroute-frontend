import { Link } from "@tanstack/react-router";
import { Briefcase, MapPin, DollarSign } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Job } from "@/lib/mock-data";

function scoreTone(score: number) {
  if (score >= 80) return "bg-success/10 text-success border-success/20";
  if (score >= 60) return "bg-primary/10 text-primary border-primary/20";
  if (score >= 40) return "bg-warning/15 text-warning-foreground border-warning/30";
  return "bg-muted text-muted-foreground border-border";
}

export function JobCard({ job }: { job: Job }) {
  return (
    <article className="group rounded-lg border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-foreground group-hover:text-primary">
              {job.title}
            </h3>
            <p className="truncate text-sm text-foreground">{job.company}</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {job.location}
              </span>
              {job.salary && (
                <span className="inline-flex items-center gap-1">
                  <DollarSign className="h-3 w-3" />
                  {job.salary}
                </span>
              )}
              <span>· {job.postedAt}</span>
            </div>
          </div>
        </div>
        <div
          className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${scoreTone(
            job.matchScore,
          )}`}
        >
          {job.matchScore}% match
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{job.description}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {job.tags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="bg-surface font-normal text-foreground"
          >
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <Link to="/jobs" className="text-xs font-medium text-primary hover:underline">
          View details
        </Link>
        <Button size="sm">Apply</Button>
      </div>
    </article>
  );
}
