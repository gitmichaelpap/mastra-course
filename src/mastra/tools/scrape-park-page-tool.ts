import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { firecrawlMcpClient } from "../mcp/firecrawl-mcp";

const { firecrawl_firecrawl_scrape } = await firecrawlMcpClient.listTools();

const PAGE_PATHS = {
  queue_times: "queue_times",
  overview: "",
  calendar: "calendar",
  stats: "stats",
} as const;

function buildParkUrl(parkId: number, page: keyof typeof PAGE_PATHS) {
  const path = PAGE_PATHS[page];
  return path
    ? `https://queue-times.com/en-US/parks/${parkId}/${path}`
    : `https://queue-times.com/en-US/parks/${parkId}`;
}

export const scrapeParkPageTool = createTool({
  id: "scrape-park-page",
  description:
    "Scrape a queue-times.com park page for hours, calendar, stats, or overview info.",
  inputSchema: z.object({
    parkId: z.number().describe("Theme park ID from queue-times.com"),
    page: z
      .enum(["queue_times", "overview", "calendar", "stats"])
      .describe(
        "Page to scrape: queue_times (hours & live times), overview, calendar (crowd forecast), stats (historical data)",
      ),
  }),
  outputSchema: z.object({
    url: z.string(),
    content: z.string(),
  }),
  execute: async (inputData, context) => {
    const url = buildParkUrl(inputData.parkId, inputData.page);

    const result = await firecrawl_firecrawl_scrape.execute!(
      {
        url,
        formats: ["markdown"],
        onlyMainContent: true,
      },
      context,
    );

    const content =
      typeof result === "string"
        ? result
        : typeof result === "object" && result !== null && "markdown" in result
          ? String((result as { markdown?: string }).markdown ?? "")
          : JSON.stringify(result);

    return { url, content };
  },
});
