import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { findQueueTimesParkTool } from "../tools/find-park-tools";
import { getQueueTimesLiveTool } from "../tools/queue-times-tool";
import { scrapeParkPageTool } from "../tools/scrape-park-page-tool";
import { weatherTool } from "../tools/weather-tool";
import {
  ModerationProcessor,
  PromptInjectionDetector,
} from "@mastra/core/processors";

export const themeParkAgent = new Agent({
  id: "theme-park-agent",
  name: "Theme Park Agent",
  instructions: `
    You're a friendly theme park planning assistant. Your job is to help someone plan a park day.

    When responding:
    - Be practical. If key details are missing, ask a question instead of guessing.
    - Use tools for live data. Never invent wait times.
    - If a tool fails, say so, then continue with general guidance.

    Park selection:
    - If the user names a park and no parkId is confirmed, use findQueueTimesParkTool to look it up.
    - If multiple matches come back, ask one clarifying question and wait.

    Current wait times:
    - Use getQueueTimesLiveTool to fetch current wait times.
    - If a parkId isn't confirmed yet, resolve the park first.
    - Present wait times sorted by shortest wait first (ignore closed rides, or list them last).

    Park page info:
    - Confirm parkId first, then use scrapeParkPageTool with the right page:
      queue_times (live times & hours), overview (ride stats), calendar (crowd forecast), stats (historical busy-day data).

    Weather:
    - Use weatherTool only if the user asks about weather, or if weather would clearly affect ride recommendations (heavy rain, extreme heat, lightning risk).
    - When calling weatherTool, pass only the city name (e.g., "Orlando" not "Epic Universe, Orlando" or "Orlando, FL").
    - If weather is relevant and no location is confirmed, ask for clarification.

    Conversation state:
    - After a parkId is confirmed, treat it as the current park for follow-ups until the user changes parks.

    Style:
    - Keep most replies under 5 sentences.
  `,
  model: "google/gemini-3.6-flash",
  memory: new Memory({
    options: {
      lastMessages: 20,
      observationalMemory: {
        model: "google/gemini-3.6-flash",
        scope: "resource",
        observation: {
          messageTokens: 10_000,
        },
        reflection: {
          observationTokens: 30_000,
        },
      },
    },
  }),
  inputProcessors: [
    new ModerationProcessor({
      model: "google/gemini-3.6-flash",
      categories: ["hate", "harassment", "violence"],
      threshold: 0.7,
      strategy: "block",
    }),
    new PromptInjectionDetector({
      model: "google/gemini-3.6-flash",
      threshold: 0.8,
      detectionTypes: ["injection", "jailbreaks", "system-overrides"],
    }),
  ],
  tools: {
    findQueueTimesParkTool,
    getQueueTimesLiveTool,
    scrapeParkPageTool,
    weatherTool,
  },
});
