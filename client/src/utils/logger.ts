import { isDevMod } from "@/lib/env";

function logToConsole(...args: any) {
  const logEnabled = isDevMod;

  if (!logEnabled) return;
  try {
    throw new Error();
  } catch (error: any) {
    let pref = "";
    const stack = error.stack;
    if (stack) {
      const lines = stack.split("\n");
      const callerLine = lines[2];
      const match = callerLine.match(/at\s+(.*?):(\d+):(\d+)/);
      if (match) {
        const filePath = match[1];
        const lineNumber = match[2];
        pref = `[${filePath}>${lineNumber}]`;
      } else {
        pref = "[Location undefined]";
      }
    } else {
      pref = "[No stack trace available]";
    }

    console.log(`${pref} gives:`, ...args);
  }
}

export default logToConsole;
