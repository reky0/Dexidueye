import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  BaseURL,
  ENDPOINTS
} from 'pokenode-ts';
import type {
  Ability,
  Item as PokeItem,
  Move,
  Pokemon,
  NamedAPIResourceList,
  PokemonSpecies
} from 'pokenode-ts'
import { catchError, Observable, throwError } from 'rxjs';

type EndpointValue = typeof ENDPOINTS[keyof typeof ENDPOINTS];

@Injectable({
  providedIn: 'root',
})
export class PokeAPIService {
  private readonly http = inject(HttpClient);

  getPokemon(nameOrId: string | number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${BaseURL.REST}/${ENDPOINTS.POKEMON}/${nameOrId}`).
      pipe(catchError(e => this.handleError(e)));
  }

  getPokemonSpecies(id: number | string): Observable<PokemonSpecies> {
    return this.http.get<PokemonSpecies>(`${BaseURL.REST}/${ENDPOINTS.POKEMON_SPECIES}/${id}`)
      .pipe(catchError(this.handleError));
  }

  getMove(nameOrId: string | number): Observable<Move> {
    return this.http.get<Move>(`${BaseURL.REST}/${ENDPOINTS.MOVE}/${nameOrId}`).
      pipe(catchError(e => this.handleError(e)));
  }

  getAbility(nameOrId: string | number): Observable<Ability> {
    return this.http.get<Ability>(`${BaseURL.REST}/${ENDPOINTS.ABILITY}/${nameOrId}`).
      pipe(catchError(e => this.handleError(e)));
  }

  getItem(nameOrId: string | number): Observable<PokeItem> {
    return this.http.get<PokeItem>(`${BaseURL.REST}/${ENDPOINTS.ITEM}/${nameOrId}`).
      pipe(catchError(e => this.handleError(e)));
  }

  getList(
    endpoint: EndpointValue,
    limit: number = 20,
    offset: number = 0
  ): Observable<NamedAPIResourceList> {
    return this.http.get<NamedAPIResourceList>(
      `${BaseURL.REST}/${endpoint}?limit=${limit}&offset=${offset}`
    ).
      pipe(catchError(e => this.handleError(e)));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error(`PokeAPI error [${error.status}]:`, error.message);
    return throwError(() => error);
  }
}
