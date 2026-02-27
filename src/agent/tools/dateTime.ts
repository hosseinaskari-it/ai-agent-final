import { z } from "zod";

export const getDateTime = {
  description: "Get the current date and time",
  inputSchema: z.object({}), // اینجا را به inputSchema تغییر دادیم
  execute: async () => {
    return new Date().toISOString();
  },
};
