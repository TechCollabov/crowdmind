import { useState, type ReactNode } from "react";
import { MAX_MESSAGE } from "@/lib/crowd-engine";
import { crowdExamples } from "@/lib/sample-data";
import { Pill, Prov } from "@/components/kit";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDemo } from "@/components/demo-state";

const example = crowdExamples.find((e) => e.label === "Specific plan")!.text;

/** The message being worked on elsewhere in the demo, or a fictional example if there isn't one. */
export function useWorkingMessage() {
  const demo = useDemo();
  const [text, setText] = useState(demo.message.trim() || example);
  return [
    text,
    (next: string) => {
      setText(next);
      demo.setMessage(next);
    },
  ] as const;
}

export function MessageBox({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (text: string) => void;
}) {
  return (
    <>
      <Label htmlFor={id}>Message</Label>
      <Textarea
        id={id}
        value={value}
        maxLength={MAX_MESSAGE}
        className="field-sizing-content mt-2 min-h-20 text-base"
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 rounded-md border border-warning/50 bg-warning/10 px-3 py-2 text-sm">
      <span className="font-medium text-warning">Demo data.</span> {children}
    </div>
  );
}

export function Problems({ title, reasons }: { title: string; reasons: string[] }) {
  if (!reasons.length) return null;
  return (
    <div
      role="alert"
      className="mt-4 rounded-md border border-warning/50 bg-warning/10 p-3 text-sm"
    >
      <p className="font-medium text-warning">{title}</p>
      <ul className="mt-1 list-disc pl-5">
        {reasons.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </div>
  );
}

export const SimLabels = () => (
  <span className="flex shrink-0 flex-wrap gap-2">
    <Pill>Demo data</Pill>
    <Prov kind="simulated" />
  </span>
);
