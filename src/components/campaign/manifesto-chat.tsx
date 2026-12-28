import { useState, type FormEvent } from "react";
import {
  MAX_MANIFESTO_QUESTION,
  demoManifestoBot,
  type ManifestoAnswer,
} from "@/lib/manifesto";
import { manifesto, manifestoQuestions } from "@/lib/sample-data";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDemo } from "@/components/demo-state";
import { DemoNote, SimLabels } from "./shared";

type Turn = { question: string; answer: ManifestoAnswer };

export function ManifestoChat() {
  const { record, question, setQuestion } = useDemo();
  const [turns, setTurns] = useState<Turn[]>([]);
  const last = turns.at(-1)?.answer;
  const used = last && "section" in last ? last.section.key : null;
  const gaps = [
    ...new Set(
      turns
        .filter((t) => t.answer.kind === "missing" || t.answer.kind === "gap")
        .map((t) => t.question),
    ),
  ];

  const ask = async (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const answer = await demoManifestoBot.ask(clean);
    setTurns((t) => [...t, { question: clean, answer }]);
    setQuestion("");
    if (answer.kind === "missing" || answer.kind === "gap")
      record(`The manifesto couldn't answer: ${clean}`, "Ask the manifesto");
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(question);
  };

  return (
    <>
      <PageHeader
        title="Ask the manifesto"
        sub="Voters ask a question and get an answer from the manifesto, with the page number. If it isn't in there, the chatbot says so."
      />
      <DemoNote>
        The manifesto is fictional and the answers are scripted. No AI is connected.
      </DemoNote>
      <div className="grid items-start gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Panel title="Ask a question" right={<SimLabels />}>
          <p className="text-xs text-muted-foreground">
            Voters would see: “This is an AI chatbot, not a person. It can make mistakes.”
          </p>
          <div
            role="log"
            aria-label="Conversation"
            tabIndex={turns.length ? 0 : undefined}
            className="mt-3 space-y-3 rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-ring"
          >
            {turns.map((t, i) => (
              <div key={i} className="space-y-2">
                <p className="ml-6 w-fit max-w-full justify-self-end break-words rounded-md bg-secondary px-3 py-2">
                  <span className="sr-only">You: </span>
                  {t.question}
                </p>
                <div className="mr-6 w-fit rounded-md border bg-surface px-3 py-2">
                  <span className="sr-only">Chatbot: </span>
                  <p>{t.answer.text}</p>
                  {"section" in t.answer && (
                    <p className="mt-1 text-xs text-primary">
                      Manifesto, page {t.answer.section.page}: {t.answer.section.title}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {manifestoQuestions.map((q) => (
              <Button
                key={q}
                size="sm"
                variant="outline"
                className="h-auto min-h-8 whitespace-normal py-1.5 text-left"
                onClick={() => void ask(q)}
              >
                {q}
              </Button>
            ))}
          </div>
          <form onSubmit={submit} className="mt-3 flex gap-2">
            <Label htmlFor="manifesto-question" className="sr-only">
              Your question
            </Label>
            <Input
              id="manifesto-question"
              value={question}
              maxLength={MAX_MANIFESTO_QUESTION}
              autoComplete="off"
              placeholder="Ask about the manifesto"
              className="min-w-0 text-base"
              onChange={(e) => setQuestion(e.target.value)}
            />
            <Button type="submit" disabled={!question.trim()}>
              Ask
            </Button>
          </form>
        </Panel>

        <div className="space-y-4">
          <Panel title="The manifesto" right={<Pill>Fictional</Pill>}>
            <ul className="space-y-3 text-sm">
              {manifesto.map((s) => (
                <li
                  key={s.key}
                  className={`rounded-md border p-3 ${used === s.key ? "border-primary bg-primary/10" : "bg-surface"}`}
                >
                  <p className="flex justify-between gap-2 font-medium">
                    {s.title}
                    <span className="shrink-0 text-xs font-normal text-muted-foreground">
                      {used === s.key ? "Used · " : ""}Page {s.page}
                    </span>
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    {[s.plan, s.cost, s.when, s.limit].filter(Boolean).join(" ")}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
          {gaps.length > 0 && (
            <Panel title="Gaps to fix in the manifesto">
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {gaps.map((g) => (
                  <li key={g} className="break-words">
                    {g}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Questions it couldn't fully answer. Only the question is kept, not who asked.
              </p>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
