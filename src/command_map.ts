import { State } from "./state.js";

export async function commandMap(state:State):Promise<void> {
    const location = await state.pokeAPI.fetchLocations(state.nextLocationsURL??undefined) ;

    state.nextLocationsURL = location.next ;
    state.prevLocationsURL = location.previous;

      for (const locations of location.results) {
    console.log(locations.name);
  }
  
}
