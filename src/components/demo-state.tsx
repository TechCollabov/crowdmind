import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { audit, type DemoAccount, type Verification } from "@/lib/sample-data";

function useDemoValues() {
  const [verification, setVerification] = useState<Verification>("Pending");
  const [reviewer, setReviewer] = useState("");
  const [decisions, setDecisions] = useState<Record<string, "approved" | "rejected">>({});
  // Who approved each item, so a later sign-in can't take over someone else's approval.
  const [approvedBy, setApprovedBy] = useState<Record<string, string>>({});
  const [account, setAccount] = useState<DemoAccount | null>(null);
  const [noAds, setNoAds] = useState(false);
  // A voter's question carried from the listening dashboard to the manifesto chatbot.
  const [question, setQuestion] = useState("");
  const [events, setEvents] = useState(audit);
  // The message being worked on, shared by the live crowd and the stress test.
  const [message, setMessage] = useState("");
  // Set when a link carries the message to the next page, so that page runs it on arrival.
  const [handedOff, setHandedOff] = useState(false);
  const handOff = (text: string) => { setMessage(text); setHandedOff(true); };
  const record = (action: string, campaign = "Demo session") => setEvents(items => [{ actor: account?.name ?? (reviewer.trim() || "Demo visitor"), action, campaign }, ...items]);
  const signIn = (next: DemoAccount | null) => {
    setAccount(next);
    setReviewer(next?.canApprove ? next.name : "");
    if (next) setEvents(items => [{ actor: next.name, action: `Signed in as ${next.role.toLowerCase()} (demo)`, campaign: "Sign-in" }, ...items]);
  };
  return { verification, setVerification, reviewer, setReviewer, decisions, setDecisions, approvedBy, setApprovedBy, account, signIn, noAds, setNoAds, question, setQuestion, events, record, message, setMessage, handedOff, setHandedOff, handOff };
}
const DemoContext = createContext<ReturnType<typeof useDemoValues> | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const value = useDemoValues();
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
/** Runs the message once if a link handed it over. The short wait lets people see the page first. */
export function useHandOff(run: (message: string) => void) {
  const { handedOff, setHandedOff, message } = useDemo();
  const latest = useRef(run);
  latest.current = run;
  useEffect(() => {
    if (!handedOff) return;
    const timer = setTimeout(() => { setHandedOff(false); latest.current(message); }, 600);
    return () => clearTimeout(timer);
  }, [handedOff, setHandedOff, message]);
}
export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("DemoProvider is required");
  return value;
}
