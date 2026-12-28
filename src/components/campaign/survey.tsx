import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CircleAlert, CircleCheck } from "lucide-react";
import { MIN_GROUP } from "@/lib/accuracy";
import type { Verdict } from "@/lib/crowd-engine";
import { surveyInvites, surveySizes } from "@/lib/sample-data";
import { demoSurvey, type SurveyReport } from "@/lib/survey";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useDemo } from "@/components/demo-state";
import { DemoNote, MessageBox, Problems, SimLabels, useWorkingMessage } from "./shared";

const verdictText: Record<Verdict, string> = {
  "towards-for": "More positive",
  "towards-against": "Less positive",
  unclear: "No clear effect",
};
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");

export function OptInSurvey() {
  const { record } = useDemo();
  const [message, setMessage] = useWorkingMessage();
  const [people, setPeople] = useState<number>(400);
  const [agreed, setAgreed] = useState(false);
  const [report, setReport] = useState<SurveyReport | null>(null);
  const [problems, setProblems] = useState<string[]>([]);
  const clear = () => {
    setReport(null);
    setProblems([]);
  };
  const run = async () => {
    const result = await demoSurvey(message, people);
    setReport(result.ok ? result.report : null);
    setProblems(result.ok ? [] : result.reasons);
    if (result.ok) record(`Ran an invented survey of ${people} people`, "Opt-in survey");
  };

  return (
    <>
      <PageHeader
        title="Opt-in survey"
        sub="Check a message with real people who chose to take part. In this demo, the answers are invented."
      />
      <DemoNote>No survey is sent and nobody is contacted.</DemoNote>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Panel title="Set up the survey">
          <MessageBox
            id="survey-message"
            value={message}
            onChange={(text) => {
              setMessage(text);
              clear();
            }}
          />
          <fieldset className="mt-4">
            <legend className="text-sm font-medium">How many people answer</legend>
            <div className="mt-2 flex gap-2">
              {surveySizes.map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant={people === n ? "default" : "outline"}
                  aria-pressed={people === n}
                  onClick={() => {
                    setPeople(n);
                    clear();
                  }}
                >
                  {n}
                </Button>
              ))}
            </div>
          </fieldset>
          <p className="mt-4 text-sm font-medium">Ways people can join</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
            {surveyInvites.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">
            People come to the survey. No bought lists, no voter files.
          </p>
        </Panel>

        <Panel title="What people see" right={<Pill>Preview</Pill>}>
          <p className="text-sm">
            This survey is run by a political campaign. Taking part is your choice, and you can stop
            at any time. We don't ask for your name. Results are only shown for groups of{" "}
            {MIN_GROUP} people or more.
          </p>
          <div className="mt-4 flex items-start gap-3">
            <Checkbox
              id="survey-consent"
              checked={agreed}
              onCheckedChange={(v) => {
                setAgreed(v === true);
                clear();
              }}
            />
            <Label htmlFor="survey-consent" className="leading-snug">
              I understand and want to take part
            </Label>
          </div>
          <div className={agreed ? "mt-4" : "mt-4 opacity-50"}>
            <blockquote className="break-words border-l-2 pl-3 text-sm">{message}</blockquote>
            <p className="mt-3 text-sm">
              Does this message make you feel more positive about the idea, less positive, or no
              different?
            </p>
          </div>
          <Button className="mt-4" disabled={!agreed || !message.trim()} onClick={() => void run()}>
            Show invented results
          </Button>
          {!agreed && (
            <p className="mt-2 text-xs text-muted-foreground">
              Tick the box first. Nobody is asked anything until they agree.
            </p>
          )}
          <Problems title="This survey wasn't run" reasons={problems} />
        </Panel>
      </div>
      <div aria-live="polite">{report && <Results report={report} />}</div>
    </>
  );
}

function Results({ report: r }: { report: SurveyReport }) {
  const hidden = r.groups.filter((g) => g.hidden);
  return (
    <Panel title="Survey results" className="mt-4" right={<SimLabels />}>
      <div className="grid gap-3 sm:grid-cols-2">
        <Result label="The simulation said" verdict={r.simulated.verdict} net={r.simulated.shift} />
        <Result
          label={`The invented survey says, ${r.people} people`}
          verdict={r.verdict}
          net={r.net}
          margin={r.margin}
        />
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm">
        {r.agrees ? (
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        ) : (
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
        )}
        {r.agrees
          ? "They point the same way. One match doesn't prove the simulation right."
          : "Miss: they don't agree. Trust the people, not the simulation."}
      </p>
      <h3 className="mt-5 text-sm font-medium">By area</h3>
      <ul className="mt-2 divide-y text-sm" data-testid="survey-groups">
        {r.groups.map((g) => (
          <li key={g.area} className="flex items-baseline justify-between gap-3 py-2.5">
            <span>
              {g.area}
              {!g.hidden && <span className="text-muted-foreground"> · {g.people} people</span>}
            </span>
            {g.hidden ? (
              <span className="text-muted-foreground">Hidden: under {MIN_GROUP} people</span>
            ) : (
              <span className="font-mono">
                {signed(g.net)} <span className="text-xs">±{g.margin}</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        Each number is people who felt more positive minus people who felt less positive, per 100.
        {hidden.length > 0 && " Small groups are hidden to protect the people in them."} People who
        choose to join a survey can differ from everyone else. This does not predict votes.
      </p>
      <Button asChild variant="outline" size="sm" className="mt-4">
        <Link to="/app/learning">See how it learns from surveys</Link>
      </Button>
    </Panel>
  );
}

function Result(props: { label: string; verdict: Verdict; net: number; margin?: number }) {
  return (
    <div className="rounded-md border bg-surface p-3">
      <p className="text-xs text-muted-foreground">{props.label}</p>
      <p className="mt-1 text-lg font-medium">{verdictText[props.verdict]}</p>
      <p className="font-mono text-sm">
        {signed(props.net)} per 100{props.margin ? ` ±${props.margin}` : ""}
      </p>
    </div>
  );
}
