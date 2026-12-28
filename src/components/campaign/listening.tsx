import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { MIN_GROUP } from "@/lib/accuracy";
import { listeningSources, listeningTopics } from "@/lib/sample-data";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo-state";
import { DemoNote } from "./shared";

// Both weeks must be big enough, or the change would give a hidden total away.
const shown = listeningTopics
  .filter((t) => t.thisWeek >= MIN_GROUP && t.lastWeek >= MIN_GROUP)
  .sort((a, b) => b.thisWeek - a.thisWeek);
const newlyShown = listeningTopics.filter((t) => t.thisWeek >= MIN_GROUP && t.lastWeek < MIN_GROUP);
const hidden = listeningTopics.filter((t) => t.thisWeek < MIN_GROUP);
const rows = [
  ...shown.map((t) => ({ ...t, change: Math.round((t.thisWeek / t.lastWeek - 1) * 100) })),
  ...newlyShown.map((t) => ({ ...t, change: null })),
].sort((a, b) => b.thisWeek - a.thisWeek);
const most = Math.max(...rows.map((t) => t.thisWeek));

export function Listening() {
  const { setQuestion } = useDemo();
  return (
    <>
      <PageHeader
        title="Listening dashboard"
        sub="What people are asking the campaign about this week, so messages answer real questions."
      />
      <DemoNote>Every number is invented. No messages or social media are being read.</DemoNote>
      <div className="grid items-start gap-4 lg:grid-cols-[1.7fr_1fr]">
        <Panel title="Questions by topic this week" right={<Pill>Demo data</Pill>}>
          <ul className="divide-y" data-testid="listening-topics">
            {rows.map((t) => (
              <li key={t.topic} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{t.topic}</span>
                  <span className="font-mono">{t.thisWeek}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(t.thisWeek / most) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <div className="min-w-0 text-sm">
                    <Change value={t.change} />
                    <p className="mt-0.5 text-muted-foreground">Most asked: {t.question}</p>
                  </div>
                  <Button asChild size="sm" variant="outline">
                    <Link
                      to="/app/manifesto"
                      aria-label={`Check the manifesto for ${t.topic}`}
                      onClick={() => setQuestion(t.question)}
                    >
                      Check the manifesto
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
            Not shown: {hidden.map((t) => t.topic).join(", ")}. Fewer than {MIN_GROUP} questions this
            week.
          </p>
        </Panel>
        <div className="space-y-4">
          <Panel title="Where it comes from">
            <ul className="list-disc space-y-1.5 pl-5 text-sm">
              {listeningSources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              Only things people chose to send to the campaign.
            </p>
          </Panel>
          <Panel title="What it never does">
            <ul className="list-disc space-y-1.5 pl-5 text-sm">
              <li>Read private messages or follow people online</li>
              <li>Keep names or link a question to a person</li>
              <li>Guess anyone's religion, ethnicity, health or sexuality</li>
              <li>Say how people will vote</li>
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              People who ask questions aren't a fair sample of all voters. Use this for ideas, then
              run a survey.
            </p>
            <Button asChild size="sm" variant="outline" className="mt-4">
              <Link to="/app/surveys">Set up a survey</Link>
            </Button>
          </Panel>
        </div>
      </div>
    </>
  );
}

function Change({ value }: { value: number | null }) {
  if (value === null)
    return <p>New this week. Last week had fewer than {MIN_GROUP} questions</p>;
  const flat = Math.abs(value) < 5;
  const Icon = flat ? Minus : value > 0 ? ArrowUp : ArrowDown;
  return (
    <p className="flex items-center gap-1.5">
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {flat ? "About the same as last week" : `${value > 0 ? "Up" : "Down"} ${Math.abs(value)}% on last week`}
    </p>
  );
}
