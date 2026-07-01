import { MAX_CONVERSATION_TURNS } from "./governance";

export type AssistantSession = {
  turns: number;
  startedAt: number;
};

export function createSession(): AssistantSession {
  return { turns: 0, startedAt: Date.now() };
}

export function incrementTurn(session: AssistantSession): AssistantSession {
  return { ...session, turns: session.turns + 1 };
}

export function shouldSuggestMeeting(session: AssistantSession): boolean {
  return session.turns >= MAX_CONVERSATION_TURNS;
}
