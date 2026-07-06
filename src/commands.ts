import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { type CLICommand } from "./state.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { explore } from "./command_explore.js";
import { commandCatch } from "./catch_command.js";

/*
export type CLICommand = {
  name: string;
  description: string;
  callback: (commands: Record<string, CLICommand>) => void;
};
*/
export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays the next 20 location areas",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: commandMapBack,
    },
    
      explore: {
    name: "explore",
    description: "Explore a location area",
    callback: explore,
  },
  
        catch: {
    name: "catch",
    description: "Catch a Pokemon",
    callback: commandCatch,
  },
  
  
    
  };
}