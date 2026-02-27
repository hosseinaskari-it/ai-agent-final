import { tools } from "./index";

export type ToolName = keyof typeof tools;

export async function executeTool(
  name: string,
  args: Record<string, unknown>,
): Promise<string> {
  const tool = tools[name as ToolName];

  if (!tool) {
    return `Unknown tool: ${name}`;
  }

  const execute = tool.execute;
  if (!execute) {
    return `Provider tool ${name} - executed by model provider`;
  }

  // @ts-ignore
  const result = await execute(args, {
    toolCallId: "",
    messages: [],
  });

  return String(result);
}
