import { createContext, useContext, useState, type ReactNode } from "react";
import { audit, type Verification } from "@/lib/sample-data";

function useDemoValues() {
  const [verification, setVerification] = useState<Verification>("Pending");
  const [reviewer, setReviewer] = useState("");
  const [decisions, setDecisions] = useState<Record<string, "approved" | "rejected">>({});
  const [events, setEvents] = useState(audit);
  // The message being worked on, shared by the live crowd and the stress test.
  const [message, setMessage] = useState("");
  const record = (action: string, campaign = "Demo session") => setEvents(items => [{ actor: reviewer.trim() || "Demo visitor", action, campaign }, ...items]);
  return { verification, setVerification, reviewer, setReviewer, decisions, setDecisions, events, record, message, setMessage };
}
const DemoContext = createContext<ReturnType<typeof useDemoValues> | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const value = useDemoValues();
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("DemoProvider is required");
  return value;
}
