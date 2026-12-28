import { useEffect, useRef, useState, type FormEvent } from "react";
import { MAX_QUESTION, demoCrowdChat, type ChatContext, type ChatTurn } from "@/lib/crowd-chat";
import { chatSuggestions } from "@/lib/sample-data";
import { Panel, Prov } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDemo } from "@/components/demo-state";

/** Give this a `key` per persona and message, so each conversation starts fresh. */
export function VoterChat(context: ChatContext) {
  const { record } = useDemo();
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!log.current || !turns.length) return;
    log.current.scrollTop = log.current.scrollHeight;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.current?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
  }, [turns]);

  const ask = async (question: string) => {
    if (busy || !question.trim()) return;
    setBusy(true);
    setFailed(false);
    try {
      const answer = await demoCrowdChat.ask(question, context, turns);
      if (!turns.length) record("Asked a simulated voter a question", "Live crowd");
      setTurns((t) => [...t, { question: question.trim(), answer }]);
      setText("");
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(text);
  };

  return (
    <div ref={panel} className="scroll-mt-20 scroll-mb-4 md:scroll-mt-4">
      <Panel title={`Ask persona ${context.persona.id}`} right={<Prov kind="simulated" />}>
        <p className="text-xs text-warning">
          Scripted demo answers. No AI is connected, and this is not a real person.
        </p>
        <div
          ref={log}
          role="log"
          aria-label="Conversation"
          tabIndex={turns.length ? 0 : undefined}
          className="mt-3 max-h-80 space-y-3 overflow-y-auto rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-ring"
        >
          {turns.map((t, i) => (
            <div key={i} className="space-y-2">
              <p className="ml-6 w-fit max-w-full justify-self-end break-words rounded-md bg-secondary px-3 py-2">
                <span className="sr-only">You: </span>
                {t.question}
              </p>
              {t.answer.ok ? (
                <p className="mr-6 w-fit break-words rounded-md border bg-surface px-3 py-2">
                  <span className="sr-only">Persona {context.persona.id}: </span>
                  {t.answer.text}
                </p>
              ) : (
                <p className="rounded-md border border-warning/50 bg-warning/10 px-3 py-2">
                  {t.answer.reason}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {chatSuggestions.map((s) => (
            <Button
              key={s}
              type="button"
              size="sm"
              variant="outline"
              className="h-auto min-h-8 whitespace-normal py-1.5 text-left"
              onClick={() => void ask(s)}
            >
              {s}
            </Button>
          ))}
        </div>
        <form onSubmit={submit} className="mt-3 flex gap-2">
          <Label htmlFor="voter-question" className="sr-only">
            Your question
          </Label>
          <Input
            id="voter-question"
            value={text}
            maxLength={MAX_QUESTION}
            autoComplete="off"
            placeholder="Ask about the message"
            className="min-w-0 text-base"
            onChange={(e) => setText(e.target.value)}
          />
          <Button type="submit" disabled={busy || !text.trim()}>
            Ask
          </Button>
        </form>
        {failed && (
          <p role="alert" className="mt-2 text-sm text-warning">
            Something went wrong. Try again.
          </p>
        )}
      </Panel>
    </div>
  );
}
