import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CircleCheck, UserRound } from "lucide-react";
import { demoAccounts, demoParts, verificationChecks } from "@/lib/sample-data";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo-state";
import { DemoNote } from "./shared";

export function SignIn() {
  const demo = useDemo();
  const { account } = demo;
  const [done, setDone] = useState<string[]>(
    demo.verification === "Verified" ? verificationChecks : [],
  );
  const check = (item: string) => {
    const next = [...done, item];
    setDone(next);
    if (next.length === verificationChecks.length) {
      demo.setVerification("Verified");
      demo.record("Campaign verified (demo)", "Verification");
    }
  };
  const manager = account?.id === "manager";

  return (
    <>
      <PageHeader
        title="Sign-in and verification"
        sub="Everyone signs in with a role, and a campaign is verified before it can export anything."
      />
      <DemoNote>
        This is a mock-up. There are no real accounts, so it never asks for an email or password.
      </DemoNote>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Panel title="1. Choose who you are" right={<Pill>Fictional people</Pill>}>
          <ul className="space-y-3">
            {demoAccounts.map((a) => (
              <li key={a.id} className="flex items-center gap-3 rounded-md border bg-surface p-3">
                <UserRound className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-medium">{a.role}</p>
                  <p className="text-muted-foreground">{a.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{a.can}</p>
                </div>
                <Button
                  size="sm"
                  variant={account?.id === a.id ? "default" : "outline"}
                  aria-pressed={account?.id === a.id}
                  aria-label={`Sign in as ${a.role}`}
                  onClick={() => demo.signIn(a)}
                >
                  {account?.id === a.id ? "Signed in" : "Sign in"}
                </Button>
              </li>
            ))}
          </ul>
          {account && (
            <Button size="sm" variant="ghost" className="mt-3" onClick={() => demo.signIn(null)}>
              Sign out
            </Button>
          )}
        </Panel>

        <Panel
          title="2. Verify the campaign"
          right={
            <Pill tone={demo.verification === "Verified" ? "primary" : "warning"}>
              {demo.verification}
            </Pill>
          }
        >
          <p className="text-sm text-muted-foreground">
            {manager
              ? "Work through each check. The same checks apply to every party."
              : "Only the campaign manager can do this. Sign in as the campaign manager to try it."}
          </p>
          <ul className="mt-3 space-y-3">
            {verificationChecks.map((item) => (
              <li
                key={item}
                className="flex items-center justify-between gap-3 border-t pt-3 text-sm"
              >
                <span>{item}</span>
                {done.includes(item) ? (
                  <span className="flex shrink-0 items-center gap-1.5 text-primary">
                    <CircleCheck className="size-4" aria-hidden="true" /> Checked
                  </span>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!manager}
                    aria-label={`Check: ${item}`}
                    onClick={() => check(item)}
                  >
                    Check
                  </Button>
                )}
              </li>
            ))}
          </ul>
          {demo.verification === "Verified" && (
            <p role="status" className="mt-4 text-sm">
              The demo campaign is verified. Next,{" "}
              <Link to="/app/approvals" className="text-primary underline underline-offset-4">
                approve a message
              </Link>
              .
            </p>
          )}
        </Panel>
      </div>

      <Panel title="What's simulated in this demo" className="mt-4">
        <ul className="divide-y text-sm">
          {demoParts.map((p) => (
            <li key={p.part} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-3 sm:gap-4">
              <span className="font-medium">{p.part}</span>
              <span>
                <span className="text-muted-foreground">Now: </span>
                {p.demo}
              </span>
              <span>
                <span className="text-muted-foreground">Real product: </span>
                {p.real}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
