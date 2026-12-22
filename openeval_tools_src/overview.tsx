import { createRoot } from "react-dom/client";
import { DataSummaryClient } from "./components/openeval-overview/data_summary_client";

declare global {
  interface Window {
    loadOpenEvalRepositoryCounts?: () => Promise<{ benchmarks: number; items: number; responses: number }>;
  }
}

const root = document.getElementById("schema-coverage");
if (root) createRoot(root).render(<DataSummaryClient />);

void window.loadOpenEvalRepositoryCounts?.().then(totals => {
  const format = new Intl.NumberFormat("en-US");
  const counts = [
    ["hero-benchmark-count", totals.benchmarks],
    ["hero-item-count", totals.items],
    ["hero-response-count", totals.responses],
  ] as const;
  for (const [id, count] of counts) {
    const element = document.getElementById(id);
    if (element) element.textContent = format.format(count);
  }
  const description = document.getElementById("repository-coverage");
  if (description) {
    description.textContent = `A growing repository with ${format.format(totals.items)} items and ${format.format(totals.responses)} responses, covering diverse models, tasks, and constructs.`;
  }
}).catch(error => {
  for (const id of ["hero-benchmark-count", "hero-item-count", "hero-response-count"]) {
    const count = document.getElementById(id);
    if (count) {
      count.textContent = "—";
      count.title = "Live count temporarily unavailable";
    }
  }
  console.warn("OpenEval dataset counts could not be loaded:", error);
});
