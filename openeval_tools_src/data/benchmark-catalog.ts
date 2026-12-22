import catalog from "../../openeval_snapshots/benchmark_catalog.json";
import type { OEBenchmark } from "./types";

// Frozen display metadata; benchmark statistics remain sourced from the
// individual benchmark snapshots.
export const benchmarkCatalog = catalog as OEBenchmark[];
