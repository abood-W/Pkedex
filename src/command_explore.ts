import { State } from "./state";

export async function explore(state:State,areaName:string):Promise<void> {
    if(!areaName){
    console.log("Please provide a location area.");
    return;
    }
    console.log(`Exploring ${areaName}...`);

      const location = await state.pokeAPI.fetchLocation(areaName);

  console.log("Found Pokemon:");

  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
  
}