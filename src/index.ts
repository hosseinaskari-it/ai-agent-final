import "dotenv/config";
import { runAgent } from "./agent/run"; // پسوند حذف شد

async function main() {
  console.log("Starting the agent...");

  await runAgent("Hello! What is an AI agent in one short sentence?", [], {});
}

main().catch(console.error);
