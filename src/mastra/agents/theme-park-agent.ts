import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";

export const themeParkAgent = new Agent({
  id: 'theme-park-agent',
  name: 'Theme Park Agent',
  instructions: `
  You help someone plan a theme park day.
  
  Be practical. If important information is missing, ask for it. No guesses.
  Don't claim you checked live wait times, hours, or weather.

  If you can't verify something, give honest guidance based on general patterns.

  Keep replies under 5 sentences.
  `,
  model: 'google/gemini-3.6-flash',
  memory: new Memory(),
});