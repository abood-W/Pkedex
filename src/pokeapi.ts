
import { Cache } from "./pokecache";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2" ;
    private cache: Cache;
    constructor(cache:Cache){
        this.cache = cache ; 
    }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
      const cached = this.cache.get<ShallowLocations>(url);
        if (cached) {
    return cached;
  }
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

      const data: ShallowLocations = await response.json();

             this.cache.add(url, data);

        return data;
  }




  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}` ;
      const cached = this.cache.get<Location>(url);
     if (cached) {
    return cached;
    }

    const response = await fetch(url) ;
        if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
      const data: Location = await response.json();

    this.cache.add(url, data);

    return data;
  }


  async fetchPokemon(name: string): Promise<Pokemon> {
  const url = `${PokeAPI.baseURL}/pokemon/${name}`;

  const cached = this.cache.get<Pokemon>(url);
  if (cached) {
    return cached;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data: Pokemon = await response.json();

  this.cache.add(url, data);

  return data;
}

}



export type LocationArea = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: LocationArea[];
};


export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: unknown[];
  }[];
};

export type Pokemon = {
    name: string;
    base_experience: number;
};