import { createInterface, type Interface } from "readline"; 
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import type { Pokemon } from "./pokeapi.js";
export type CLICommand = {
  name: string;
  description: string;
  callback:(state: State , ...args:string[]) =>Promise<void>;
};

export type State={
   rl:Interface  ;
   commands:Record<string,CLICommand>;
   pokeAPI:PokeAPI;
   nextLocationsURL: string | null;
   prevLocationsURL: string | null;
   pokedex: Record<string, Pokemon>;
}

export function initState():State{
    const cache = new Cache(5 * 60 * 1000);
      const rl =  createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
      });
      const commands = getCommands();
      return {
        rl ,
        commands,
        pokeAPI: new PokeAPI(cache),
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokedex: {},
      };
     
} 