import { createFileRoute, Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — ResumeRoute" }] }),
  component: Login,
});

function Login() {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-primary p-10 text-primary-foreground md:flex">
        <Logo className="[&_span:last-child]:text-primary-foreground [&_span:first-child]:bg-white [&_span:first-child]:text-primary" />
        <div>
          <h2 className="text-3xl font-semibold leading-tight">
            Welcome back. Your next role is waiting.
          </h2>
          <p className="mt-3 max-w-sm text-primary-foreground/80">
            Sign in to see today's new matches and pick up where you left off.
          </p>
        </div>
        <p className="text-xs text-primary-foreground/70">© ResumeRoute</p>
      </div>

      <div className="flex items-center justify-center bg-background p-6">
        <div className="w-full max-w-sm">
          <div className="md:hidden">
            <Logo />
          </div>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Welcome back to ResumeRoute.</p>

          <form className="mt-8 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@company.com" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-primary hover:underline">
                  Forgot?
                </a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <Button asChild className="w-full" size="lg">
              <Link to="/dashboard">Sign in</Link>
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/signup" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
