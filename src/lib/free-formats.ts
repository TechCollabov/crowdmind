// Turns one message into drafts for channels that cost nothing to place. Everyone gets the same
// message: only the opening and closing lines change. Nothing here is sent or posted.

export type FreeFormat = { name: string; how: string; text: string };
export const PAID_FORMAT = "Online ad text";

export function freeFormats(message: string): FreeFormat[] {
  const body = message.trim();
  return [
    {
      name: "Door leaflet",
      how: "Handed out by volunteers",
      text: `${body}\n\nQuestions? Come and ask us at the town square stall.`,
    },
    {
      name: "Email to people who signed up",
      how: "Only to people who asked for it",
      text: `Hello,\n\n${body}\n\nReply with your questions. You can unsubscribe at any time.`,
    },
    {
      name: "Town hall opening",
      how: "Read out by the candidate",
      text: `Thank you for coming. ${body}\n\nI'd like to spend most of tonight on your questions.`,
    },
    {
      name: "Website answer",
      how: "Published on the campaign's own site",
      text: `What are you proposing?\n\n${body}`,
    },
  ];
}
