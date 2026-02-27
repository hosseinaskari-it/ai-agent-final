import "dotenv/config";
import { runAgent } from "./agent/run";

async function main() {
  console.log("Starting the agent...");

  await runAgent(
    "What is the exact date and time right now?", // سوال را تغییر دادیم
    [],
    {},
  );
}

main().catch(console.error);
