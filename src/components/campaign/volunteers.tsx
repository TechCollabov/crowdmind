import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { MIN_GROUP } from "@/lib/accuracy";
import { conversationTopics, volunteerShifts } from "@/lib/sample-data";
import { demoStressTester, type StressTest } from "@/lib/stress-test";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo-state";
import { DemoNote, MessageBox, Problems, SimLabels, useWorkingMessage } from "./shared";

export function Volunteers() {
  const { record } = useDemo();
  const [message, setMessage] = useWorkingMessage();
  const [guide, setGuide] = useState<StressTest | null>(null);
  const [problems, setProblems] = useState<string[]>([]);
  const [joined, setJoined] = useState(() =>
    Object.fromEntries(volunteerShifts.map((s) => [s.id, s.joined])),
  );
  const [heard, setHeard] = useState<Record<string, number>>({});
  const total = Object.values(heard).reduce((a, b) => a + b, 0);

  const make = async () => {
    const result = await demoStressTester.run(message);
    setGuide(result.ok ? result.test : null);
    setProblems(result.ok ? [] : result.reasons);
    if (result.ok) record("Made a volunteer conversation guide", "Volunteer tools");
  };
  const unsourced = guide?.claims.filter((c) => !c.sourced) ?? [];

  return (
    <>
      <PageHeader
        title="Volunteer tools"
        sub="Help volunteers have honest conversations. They listen first, answer fairly and never record who said what."
      />
      <DemoNote>The shifts are fictional and nobody is contacted.</DemoNote>
      <div className="grid items-start gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Conversation guide" right={<SimLabels />}>
          <MessageBox
            id="volunteer-message"
            value={message}
            onChange={(text) => {
              setMessage(text);
              setGuide(null);
              setProblems([]);
            }}
          />
          <Button className="mt-3" disabled={!message.trim()} onClick={() => void make()}>
            Make the guide
          </Button>
          <Problems title="No guide was made" reasons={problems} />
          <div aria-live="polite">
            {guide && (
              <ol className="mt-5 space-y-4 text-sm" data-testid="guide">
                <Step n={1} title="Say who you are">
                  “Hi, I'm a volunteer for the campaign. Have you got two minutes? It's fine to say
                  no.”
                </Step>
                <Step n={2} title="Ask, then listen">
                  “What matters most to you around here?”
                </Step>
                <Step n={3} title="Share the message">
                  <span className="break-words">“{guide.message}”</span>
                  {unsourced.length > 0 && (
                    <span className="mt-1 block text-warning">
                      Don't use this yet: {unsourced.length}{" "}
                      {unsourced.length === 1 ? "claim has" : "claims have"} no source.
                    </span>
                  )}
                </Step>
                <Step n={4} title="Be ready for fair questions">
                  <ul className="list-disc space-y-1 pl-4">
                    {guide.criticisms.map((c) => (
                      <li key={c.key}>{c.line}</li>
                    ))}
                  </ul>
                </Step>
                <Step n={5} title="If you don't know, say so">
                  “I don't know, and I don't want to guess. You can ask the campaign directly.”
                </Step>
                <Step n={6} title="Respect a no">
                  Thank them and leave. For voting dates and rules, point to the official election
                  authority.
                </Step>
              </ol>
            )}
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="Shifts" right={<Pill>Fictional</Pill>}>
            <ul className="divide-y text-sm">
              {volunteerShifts.map((s) => {
                const count = joined[s.id] ?? 0;
                const left = s.needed - count;
                const change = (by: number) => setJoined((j) => ({ ...j, [s.id]: count + by }));
                return (
                  <li
                    key={s.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-muted-foreground">{s.time}</p>
                      <p className="text-xs">
                        {count} of {s.needed} · {left > 0 ? `${left} more needed` : "Full"}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        size="icon"
                        variant="outline"
                        disabled={count === 0}
                        aria-label={`Remove a volunteer from ${s.name}`}
                        onClick={() => change(-1)}
                      >
                        <Minus aria-hidden="true" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        disabled={left <= 0}
                        aria-label={`Add a volunteer to ${s.name}`}
                        onClick={() => change(1)}
                      >
                        <Plus aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>
          <Panel title="What did people bring up?">
            <p className="text-sm text-muted-foreground">
              After a conversation, tap the topic. No names, addresses or opinions about anyone.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {conversationTopics.map((t) => (
                <Button
                  key={t}
                  size="sm"
                  variant="outline"
                  onClick={() => setHeard((h) => ({ ...h, [t]: (h[t] ?? 0) + 1 }))}
                >
                  {t}
                </Button>
              ))}
            </div>
            <p role="status" className="mt-3 text-sm">
              {total} {total === 1 ? "conversation" : "conversations"} counted
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              A topic's total is only shown once {MIN_GROUP} people have brought it up.
            </p>
            {Object.entries(heard)
              .filter(([, n]) => n >= MIN_GROUP)
              .map(([t, n]) => (
                <p key={t} className="mt-1 text-sm">
                  {t}: {n}
                </p>
              ))}
          </Panel>
        </div>
      </div>
    </>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="font-mono text-primary" aria-hidden="true">
        {n}
      </span>
      <div className="min-w-0">
        <h3 className="font-medium">{title}</h3>
        <div className="mt-1 text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}
