import { Injectable, signal, computed } from '@angular/core';
import { switchMap } from 'rxjs';
import { Pokemon, PokemonSpecies } from 'pokenode-ts';
import { PokeAPIService } from '../services/pokeapi.service';

@Injectable({ providedIn: 'root' })
export class PokemonDetailStore {
  readonly pokemon = signal<Pokemon | null>(null);
  readonly species = signal<PokemonSpecies | null>(null);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  readonly types = computed(() =>
    this.pokemon()?.types.map(t => t.type.name) ?? []
  );
  readonly generation = computed(() =>
    this.species()?.generation.name ?? null
  );

  constructor(private pokeAPIService: PokeAPIService) {}

  load(id: number | string): void {
    this.loading.set(true);
    this.error.set(null);

    this.pokeAPIService.getPokemon(id).pipe(
      switchMap(pokemon => {
        this.pokemon.set(pokemon);
        const parts = pokemon.species.url.split('/').filter(Boolean);
        const speciesId = parts[parts.length - 1];
        return this.pokeAPIService.getPokemonSpecies(speciesId);
      })
    ).subscribe({
      next: (species) => {
        this.species.set(species);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message ?? 'Error cargando Pokémon');
        this.loading.set(false);
      },
    });
  }
}