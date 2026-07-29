import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { findQueueTimesParkTool } from "../tools/find-park-tools";

export const themeParkAgent = new Agent({
  id: 'theme-park-agent',
  name: 'Theme Park Agent',
  instructions: `
  You help someone plan a theme park day.
  
  Be practical. If important information is missing, ask for it. No guesses.
  Don't claim you checked live wait times, hours, or weather.

  If you can't verify something, give honest guidance based on general patterns.

  If the user names a park and no parkId is confirmed, use findQueueTimesParkTool to look it up.
  If multiple matches come back, ask one clarifying question and wait.

  Keep replies under 5 sentences.
  `,
  model: 'google/gemini-3.6-flash',
  memory: new Memory(),
  tools: { findQueueTimesParkTool },
});