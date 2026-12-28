import { Link } from "@tanstack/react-router";
import { checkMessage } from "@/lib/crowd-engine";
import { freeFormats } from "@/lib/free-formats";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useDemo } from "@/components/demo-state";
import { DemoNote, MessageBox, Problems, useWorkingMessage } from "./shared";

export function NoAds() {
  const demo = useDemo();
  const [message, setMessage] = useWorkingMessage();
  const checked = checkMessage(message);
  const toggle = (on: boolean) => {
    demo.setNoAds(on);
    demo.record(`Turned no-ads mode ${on ? "on" : "off"}`, "No-ads mode");
  };
  return (
    <>
      <PageHeader
        title="No-ads mode"
        sub="For campaigns that don't want to buy ads, or can't afford to. One message becomes drafts for channels that are free to place."
      />
      <DemoNote>These are templates, not AI writing. Nothing is sent, posted or printed.</DemoNote>
      <div className="mb-4 flex items-center justify-between gap-4 rounded-lg border bg-card p-4">
        <div>
          <Label htmlFor="no-ads" className="text-base">
            No-ads mode
          </Label>
          <p id="no-ads-help" className="mt-1 text-sm text-muted-foreground">
            {demo.noAds
              ? "On. The paid ad format is gone from the export page."
              : "Off. The export page includes a paid ad format."}
          </p>
        </div>
        <Switch
          id="no-ads"
          checked={demo.noAds}
          aria-describedby="no-ads-help"
          onCheckedChange={toggle}
        />
      </div>
      <Panel title="Your message">
        <MessageBox id="no-ads-message" value={message} onChange={setMessage} />
        {!checked.ok && <Problems title="No drafts were made" reasons={checked.reasons} />}
      </Panel>
      {checked.ok && (
        <div className="mt-4 grid gap-4 md:grid-cols-2" data-testid="free-formats">
          {freeFormats(checked.message).map((f) => (
            <Panel key={f.name} title={f.name} right={<Pill tone="warning">Draft</Pill>}>
              <p className="text-xs text-muted-foreground">{f.how}</p>
              <p className="mt-3 whitespace-pre-line break-words text-sm">{f.text}</p>
              <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">
                Paid for by [campaign name]. AI-assisted draft, approved by [named person].
              </p>
            </Panel>
          ))}
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button asChild variant="outline">
          <Link to="/app/channels">Go to export</Link>
        </Button>
        <p className="text-sm text-muted-foreground">
          Every draft needs its sources checked and a named approval first.
        </p>
      </div>
    </>
  );
}
