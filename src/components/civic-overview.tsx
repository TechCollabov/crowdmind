import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { campaigns, contextTopics, timeline, feedback, recommendations, countryChecklist } from "@/lib/sample-data";
import { calibrationError } from "@/lib/demo-rules";
import { PageHeader, Panel, Pill, Prov, Stat } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useDemo } from "./demo-state";

export function CivicDashboard() {
  const demo = useDemo();
  return <>
    <PageHeader title="Message testing dashboard" sub="Write a message, see how simulated groups of undecided voters might react, improve it, then check it with real people. Everything here is fictional demo data." actions={<Button asChild><Link to="/app/crowd">Test a message</Link></Button>} />
    <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Demo messages" value={String(campaigns.length)} hint="All fictional examples" kind="simulated" />
      <Stat label="Organisation verification" value={demo.verification} hint="Visitor-controlled demo status" />
      <Stat label="Drafts awaiting review" value={String(3 - Object.keys(demo.decisions).length)} hint="Demo session only" />
      <Stat label="Live results" value="None" hint="No research or surveys connected" />
    </div>
    <div className="grid gap-4 lg:grid-cols-3"><Panel title="Demo messages" className="lg:col-span-2"><div className="divide-y">{campaigns.map(c => <Link key={c.id} to="/app/campaigns/$id" params={{ id: c.id }} className="flex flex-wrap items-center justify-between gap-3 py-4 hover:text-primary"><div><div className="text-sm font-medium">{c.name}</div><div className="mt-1 text-xs text-muted-foreground">{c.topic} · Demo · v{c.version}</div></div><Pill>{c.status}</Pill></Link>)}</div></Panel>
      <Panel title="Demo activity"><ul className="space-y-4">{demo.events.slice(0, 4).map((event, i) => <li key={i}><div className="text-xs text-primary">{event.actor} · Demo</div><p className="mt-1 text-sm">{event.action}</p></li>)}</ul></Panel></div>
    <Panel title="Honest messages, clear limits" className="mt-4"><p className="text-sm text-muted-foreground">CrowdMind helps campaigns make an honest case to undecided voters, using broad groups and fictional personas. No voter files, individual profiles, sensitive-trait targeting, false voting information, deepfakes or automated distribution. Results do not predict votes.</p></Panel>
  </>;
}

export function CivicCampaigns() {
  return <><PageHeader title="Messages & sources" sub="Open a fictional message brief to inspect its questions, source references and review constraints. File upload and automatic extraction are not connected." />
    <div className="grid gap-4 md:grid-cols-2">{campaigns.map(c => <Panel key={c.id} title={c.topic} right={<Pill>Demo</Pill>}><Link to="/app/campaigns/$id" params={{ id: c.id }} className="font-display text-lg hover:text-primary">{c.name}</Link><div className="mt-3 flex flex-wrap gap-2"><Pill>{c.status}</Pill><Pill tone={c.verification === "Rejected" ? "destructive" : "warning"}>Sample verification: {c.verification}</Pill><Pill>v{c.version}</Pill></div><p className="mt-3 text-xs text-muted-foreground">Fictional example. Organisation verification is a visual demonstration, not a security check.</p></Panel>)}</div></>;
}

export function CivicContext() {
  return <><PageHeader title="Voter questions" sub="What undecided voters might ask about each topic. Broad topics only: no individual records and no targeting by inferred sensitive traits." />
    <Panel title="Evidence boundary" className="mb-4"><p className="text-sm text-muted-foreground">A real review would use public documents or consented, aggregate survey findings with citations. This demo contains fictional references only: none are validated research, and no population shares are estimated.</p></Panel>
    <div className="grid gap-4 md:grid-cols-2">{contextTopics.map(topic => <Panel key={topic.id} title={topic.title} right={<Prov kind="simulated" />}><ul className="list-disc space-y-2 pl-4 text-sm">{topic.questions.map(q => <li key={q}>{q}</li>)}</ul><div className="mt-4 border-t pt-3 text-xs text-muted-foreground"><p>Demo reference: {topic.source}</p><p className="mt-2">{topic.limitation}</p></div></Panel>)}</div></>;
}

export function CivicEvidenceMap() {
  return <><PageHeader title="Evidence map" sub="A document-to-question map, not a social influence network. No people, exposure propagation or targeting are modelled." />
    <Panel title="Transit message · illustrative source relationships" right={<Prov kind="simulated" />}><div className="space-y-4">{contextTopics.map(topic => <div key={topic.id} className="grid gap-3 rounded-md border bg-surface p-4 sm:grid-cols-[1fr_auto_1fr]"><div><div className="text-xs text-muted-foreground">Topic</div><h3 className="mt-1 text-sm font-medium">{topic.title}</h3></div><span className="self-center text-primary" aria-hidden="true">→</span><div><div className="text-xs text-muted-foreground">Reference to inspect</div><p className="mt-1 text-sm">{topic.source}</p></div></div>)}</div><p className="mt-4 text-xs text-muted-foreground">These links are fictional. A citation alone does not prove a claim; a human must inspect the original source.</p></Panel></>;
}

export function CivicTimeline() {
  return <><PageHeader title="Review timeline" sub="Illustrative review stages for the transit message. No publishing, spending or automated execution." /><Panel><ol className="space-y-4">{timeline.map(t => <li key={t.stage} className="flex flex-wrap items-center gap-3 rounded border p-3"><span className="font-mono text-sm text-primary">{t.stage}</span><span className="min-w-0 flex-1 text-sm">{t.item}</span><Pill>{t.state}</Pill></li>)}</ol></Panel></>;
}

export function CivicFeedback() {
  const error = calibrationError(feedback);
  return <><PageHeader title="Prediction vs reality" sub="Illustrative comparison on the same 0–100 comprehension scale. No opt-in survey results have been collected." />
    <div className="mb-4 grid gap-3 sm:grid-cols-3"><Stat label="Mean absolute difference" value={`${error.toFixed(1)} pts`} hint="Demo calculation, not validated calibration" kind="simulated" /><Stat label="Actual survey responses" value="None" hint="All displayed observations are fictional" /><Stat label="Vote prediction" value="Not offered" hint="Editorial understanding only" /></div>
    <Panel title="Demo estimates vs fictional survey observations" right={<Prov kind="simulated" />}><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-xs text-muted-foreground"><tr><th className="pb-3">Draft</th><th>Demo estimate</th><th>Fictional observation</th><th>Absolute difference</th></tr></thead><tbody className="divide-y">{feedback.map(row => <tr key={row.draft}><td className="py-3">{row.draft}</td><td className="font-mono">{row.predicted}/100</td><td className="font-mono">{row.observed}/100</td><td className="font-mono">{Math.abs(row.predicted - row.observed)} pts</td></tr>)}</tbody></table></div><p className="mt-4 text-xs text-muted-foreground">These invented values explain the calculation only. Future feedback must be opt-in and aggregate, use a comparable question and disclose sample size and methodology. Agreement is not evidence of causal effects or electoral outcomes.</p></Panel></>;
}

export function CivicRevisions() {
  const { record } = useDemo();
  const [noted, setNoted] = useState<string[]>([]);
  return <><PageHeader title="Revision notes" sub="Illustrative suggestions for making a message clearer, better sourced and more complete." /><div className="space-y-4">{recommendations.map(note => <Panel key={note.title} title={note.title} right={<Prov kind={note.basis} />}><p className="text-sm text-muted-foreground">{note.detail}</p><Button className="mt-4" size="sm" variant="secondary" disabled={noted.includes(note.title)} onClick={() => { record(`Marked revision for review: ${note.title}`); setNoted(items => [...items, note.title]); }}>{noted.includes(note.title) ? "Marked in demo log" : "Mark for review"}</Button></Panel>)}</div></>;
}

export function CivicAudit() {
  const { events } = useDemo();
  return <><PageHeader title="Demo activity & refusal log" sub="Illustrative starting entries plus actions from this session. Not a secure, complete or durable audit trail; reloading clears your actions." /><Panel><div className="divide-y">{events.map((event, i) => <div key={i} className="grid gap-2 py-4 sm:grid-cols-[150px_1fr]"><div><Pill>Demo</Pill><p className="mt-1 text-xs text-muted-foreground">{event.actor}</p></div><div><p className="text-sm">{event.action}</p><p className="mt-1 text-xs text-muted-foreground">{event.campaign}</p></div></div>)}</div></Panel></>;
}

export function CivicSettings() {
  const demo = useDemo();
  const [checked, setChecked] = useState<string[]>([]);
  return <><PageHeader title="Demo settings & country checklist" sub="Confirm with legal counsel. These editable controls are illustrative, not legal advice or enforced campaign permissions." />
    <div className="grid gap-4 lg:grid-cols-2"><Panel title="Organisation verification · demo only"><p className="mb-4 text-sm text-muted-foreground">Anyone visiting this demo can change this status. It applies to the transit message export preview only; it does not verify an organisation.</p><div className="flex flex-wrap gap-2">{(["Pending", "Verified", "Rejected"] as const).map(status => <Button key={status} size="sm" variant={demo.verification === status ? "default" : "outline"} aria-pressed={demo.verification === status} onClick={() => { demo.setVerification(status); demo.record(`Set demo verification to ${status}`, "Transit message"); }}>{status}</Button>)}</div><p className="mt-3 text-sm">Current demo status: {demo.verification}</p></Panel>
      <Panel title="Review & distribution"><Pill>Approval required</Pill><Pill>Export only</Pill><p className="mt-3 text-sm text-muted-foreground">Every draft needs a named human review. No auto-posting, bots, automated replies, direct messages, spend controls or connected accounts.</p><Label htmlFor="settings-reviewer" className="mt-4 block">Demo reviewer name</Label><Input id="settings-reviewer" value={demo.reviewer} onChange={e => demo.setReviewer(e.target.value)} className="mt-2" /></Panel>
      <Panel title="Country rules checklist · Confirm with legal counsel" className="lg:col-span-2"><Label htmlFor="country">Country or jurisdiction</Label><Input id="country" placeholder="Enter the jurisdiction to review" className="mt-2 mb-4" />{countryChecklist.map(item => <div key={item} className="mb-3 flex items-start gap-3"><Checkbox id={item} checked={checked.includes(item)} onCheckedChange={value => setChecked(items => value === true ? [...items, item] : items.filter(x => x !== item))} /><Label htmlFor={item}>{item}</Label></div>)}<Label htmlFor="legal-notes" className="mt-4 block">Legal review notes</Label><Textarea id="legal-notes" className="mt-2" placeholder="Record requirements to confirm with counsel. Session only." /><p className="mt-3 text-xs text-muted-foreground">Checkboxes record your demo checklist only. They do not establish compliance.</p></Panel></div></>;
}

export function CivicTrust() {
  return <><PageHeader title="What CrowdMind does—and refuses to do" sub="The same boundaries apply to every party and viewpoint. CrowdMind helps campaigns test honest messages with broad, simulated groups of undecided voters. This public demo is a concept." /><div className="grid gap-4 md:grid-cols-2"><Panel title="What this demo shows"><ul className="list-disc space-y-3 pl-4 text-sm"><li>Fictional campaign messages and source references</li><li>A live crowd of 200 fictional personas reacting to a message, with scripted answers to your questions</li><li>A heatmap comparing up to five messages across broad groups</li><li>A stress test with fair criticisms, unsourced claims and a rewrite with gaps to fill</li><li>Illustrative clarity and source-coverage comparisons</li><li>Named review and verification controls, visibly unenforced</li><li>Attribution and AI-disclosure preview</li><li>Example refusals and a session activity log</li></ul></Panel><Panel title="What we refuse to do"><ul className="list-disc space-y-3 pl-4 text-sm"><li>Voter files or individual profiles</li><li>Targeting by sensitive traits, or scoring how persuadable an individual is</li><li>False voting information or voter discouragement</li><li>Impersonation, invented endorsements or deepfakes</li><li>Automated posting, bots, fake accounts, replies or DMs</li></ul></Panel></div><Panel title="Limits of this demonstration" className="mt-4"><p className="text-sm text-muted-foreground">No sign-in, real verification, AI fact checking, research ingestion or live campaign activity is connected. All scores and references are fictional. The live crowd matches simple text patterns, does not understand meaning and says nothing about how real people would vote. The guardrail checker uses simple text matches and can miss unsafe content or flag harmless mentions. Do not enter real voter records or private personal data.</p></Panel></>;
}
