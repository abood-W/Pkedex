
import { initState } from "./state.js";
import type { State } from "./state.js";
export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

export function startREPL(state:State) {
 // const state = initState()

  state.rl.prompt();
  state.rl.on("line", async (line: string) => {
const words = cleanInput(line);
  const commandName = words[0];
  const args = words.slice(1);
  if (words.length === 0) {
    state.rl.prompt();
    return;
  }

  const command = state.commands[words[0]];

  if (!command) {
    console.log("Unknown command");
    state.rl.prompt();
    return;
  }

  try {
    await command.callback(state , ...args);
  } catch (err) {
    console.error(err);
  }

  state.rl.prompt();
});

}