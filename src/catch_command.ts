import { State } from "./state";

export async function commandCatch(
    state: State,
    pokemonName: string
): Promise<void> {

    if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
}

console.log(`Throwing a Pokeball at ${pokemonName}...`);
const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);


const catchRate = 200 / pokemon.base_experience;

if (Math.random() < catchRate) {
  console.log(`${pokemonName} was caught!`);
} else {
  console.log(`${pokemonName} escaped!`);
}

}