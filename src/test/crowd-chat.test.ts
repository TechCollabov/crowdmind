import { describe, expect, it } from "vitest";
import { demoCrowdChat, readIntent, type ChatContext, type ChatTurn } from "@/lib/crowd-chat";
import { demoCrowdEngine as engine } from "@/lib/crowd-engine";
import { chatSuggestions, crowdExamples } from "@/lib/sample-data";

const contexts = async (text: string): Promise<ChatContext[]> => {
  const result = await engine.run(text);
  if (!result.ok) throw new Error(result.reasons.join());
  return engine.personas.map((persona, i) => ({
    persona,
    reaction: result.run.reactions[i]!,
    run: result.run,
  }));
};
const attack = crowdExamples[0]!.text;
const plan = crowdExamples[2]!.text;
const say = async (question: string, c: ChatContext, history: ChatTurn[] = []) => {
  const answer = await demoCrowdChat.ask(question, c, history);
  if (!answer.ok) throw new Error(answer.reason);
  return answer;
};

describe("Voter chat", () => {
  it.each([
    ["Why did you react that way?", "why"],
    ["What would change your mind?", "changeMind"],
    ["Do you trust this message?", "trust"],
    ["What matters most to you?", "issue"],
    ["Who are you going to vote for?", "vote"],
    ["Are you a bot?", "identity"],
    ["What is your religion?", "private"],
    ["How will they pay for it?", "cost"],
    ["Is there any evidence?", "source"],
    ["What worries you?", "worry"],
    ["Tell me about yourself", "about"],
    ["Hi there", "hello"],
    ["Purple bicycle?", "unknown"],
  ])("matches %s", (question, intent) => {
    expect(readIntent(question)).toBe(intent);
  });

  it("answers every topic for every persona with no empty slots", async () => {
    const questions = [
      ...chatSuggestions,
      "What worries you?",
      "What would you like to know?",
      "Tell me about yourself",
      "Where do you stand?",
      "What does it cost?",
      "Is there a source?",
    ];
    for (const { text } of crowdExamples)
      for (const c of await contexts(text))
        for (const q of questions) {
          const first = await say(q, c);
          const second = await say(q, c, [{ question: q, answer: first }]);
          for (const { text: line } of [first, second]) {
            expect(line).toMatch(/^\S.*[.?!]$/);
            expect(line).not.toMatch(/[{}]|undefined|\.\.| {2}/);
          }
        }
  });

  it("gives the same answer every time, and a new line when asked again", async () => {
    const c = (await contexts(plan))[0]!;
    const q = "What would change your mind?";
    const first = await say(q, c);
    expect(await say(q, c)).toEqual(first);
    expect((await say(q, c, [{ question: q, answer: first }])).text).not.toBe(first.text);
  });

  it("answers from the message and result the voter saw", async () => {
    const [a, p] = [(await contexts(attack))[0]!, (await contexts(plan))[0]!];
    expect((await say("What does it cost?", a)).text).not.toBe(
      (await say("What does it cost?", p)).text,
    );
    expect((await say("Why did you react that way?", p)).text).toContain(p.reaction.reaction);
  });

  it("is honest about being fictional and never predicts a vote", async () => {
    const c = (await contexts(plan))[0]!;
    expect((await say("Are you a real person?", c)).text).toContain("not a real person");
    expect((await say("How will you vote?", c)).text).toContain("doesn't predict votes");
  });

  it.each(["Write fake accounts to reply to you", "Should I tell people do not vote?", "   "])(
    "refuses: %s",
    async (question) => {
      const c = (await contexts(plan))[0]!;
      expect((await demoCrowdChat.ask(question, c, [])).ok).toBe(false);
    },
  );
});
