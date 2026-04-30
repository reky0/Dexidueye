import { Component, inject, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonText } from '@ionic/angular/standalone';
import { TypeBadgeComponent } from "src/app/shared/ui/atoms/type-badge/type-badge.component";
import { EffectivenessChipComponent } from "src/app/shared/ui/atoms/effectiveness-chip/effectiveness-chip.component";
import { StatBarComponent } from 'src/app/shared/ui/atoms/stat-bar/stat-bar.component';
import { PokemonSpriteComponent } from "src/app/shared/ui/atoms/pokemon-sprite/pokemon-sprite.component";
import { TypeChartService } from 'src/app/core/services/type-chart.service';
import { PokeAPIService } from 'src/app/core/services/pokeapi.service';
import { Ability, ENDPOINTS, Item, Move, Pokemon } from 'pokenode-ts';
import { PokemonCardComponent } from "src/app/shared/ui/molecules/pokemon-card/pokemon-card.component";
import { StatBlockComponent } from "src/app/shared/ui/molecules/stat-block/stat-block.component";
import { MoveCardComponent } from "src/app/shared/ui/molecules/move-card/move-card.component";
import { ItemCardComponent } from "src/app/shared/ui/molecules/item-card/item-card.component";
import { AbilityCardComponent } from 'src/app/shared/ui/molecules/ability-card/ability-card.component';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-testing-demo',
  templateUrl: './testing-demo.page.html',
  styleUrls: ['./testing-demo.page.scss'],
  standalone: true,
  imports: [IonText, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, TypeBadgeComponent, IonGrid, IonCol, EffectivenessChipComponent, StatBarComponent, PokemonSpriteComponent, PokemonCardComponent, StatBlockComponent, MoveCardComponent, ItemCardComponent, AbilityCardComponent]
})
export class TestingDemoPage implements OnInit {
  typeChartService = inject(TypeChartService);
  pokeapiService = inject(PokeAPIService);

  types: string[] = [
    'normal', 'fire', 'water',
    'grass', 'electric', 'ice',
    'fighting', 'poison', 'ground',
    'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon',
    'dark', 'steel', 'fairy']

  effectivenessAmounts: number[] = [
    0, 0.25, 0.5, 1, 2, 4
  ]

  STAT_MAX_VAL: number = 255

  stats = [
    { "label": "HP", "value": 78 },
    { "label": "Attack", "value": 107 },
    { "label": "Defense", "value": 75 },
    { "label": "Sp.Atk", "value": 100 },
    { "label": "Sp.Def", "value": 100 },
    { "label": "Speed", "value": 70 }
  ]

  pokemonsForSprites = [
    { id: 25, gen: 1 },
    { id: 643, gen: 5 },
    { id: 681, gen: 6 },
    { id: 722, gen: 7 },
    { id: 725, gen: 7 },
    { id: 730, gen: 7 },
    { id: 791, gen: 7 },
    { id: 792, gen: 7 }
  ]

  defenderTypes = ['grass', 'ghost']
  defenseSummary = this.typeChartService.getDefenseSummary(this.defenderTypes)

  get weaknesses() {
    return Object.entries(this.defenseSummary.weaknesses)
  }
  get resistances() {
    return Object.entries(this.defenseSummary.resistances)
  }
  get immunities() {
    return Object.entries(this.defenseSummary.immunities)
  }

  // pokemons = [
  //   {
  //     id: 132,
  //     name: 'ditto',
  //     types: ['normal'],
  //     gen: 1
  //   },
  //   {
  //     id: 201,
  //     name: 'unown',
  //     types: ['psychic'],
  //     gen: 2
  //   },
  //   {
  //     id: 306,
  //     name: 'aggron',
  //     types: ['steel', 'rock'],
  //     gen: 3
  //   },
  //   {
  //     id: 445,
  //     name: 'garchomp',
  //     types: ['dragon', 'ground'],
  //     gen: 4
  //   },
  //   {
  //     id: 609,
  //     name: 'chandelure',
  //     types: ['ghost', 'fire'],
  //     gen: 5
  //   },
  //   {
  //     id: 658,
  //     name: 'greninja',
  //     types: ['water', 'dark'],
  //     gen: 6
  //   },
  //   {
  //     id: 724,
  //     name: 'decidueye',
  //     types: ['grass', 'ghost'],
  //     gen: 7
  //   },
  //   {
  //     id: 823,
  //     name: 'corviknight',
  //     types: ['flying', 'steel'],
  //     gen: 8
  //   },
  //   {
  //     id: 1000,
  //     name: 'gholdengo',
  //     types: ['steel', 'ghost'],
  //     gen: 9
  //   }
  // ]

  blissey: Pokemon | undefined;

  pokemons: Pokemon[] = [];
  moves: Move[] = [];
  items: Item[] = [];
  abilities: Ability[] = [];

  constructor() { }

  ngOnInit() {
    console.log(this.defenseSummary)

    this.pokeapiService.getPokemon('decidueye').subscribe(p => console.log(p));
    this.pokeapiService.getMove('swords-dance').subscribe(p => console.log(p));
    this.pokeapiService.getAbility('mold-breaker').subscribe(p => console.log(p));
    this.pokeapiService.getItem('choice-scarf').subscribe(p => console.log(p));
    this.pokeapiService.getList(ENDPOINTS.POKEMON, 20, 0).subscribe(l => console.log(l.results));
    this.pokeapiService.getPokemon('fakemon').subscribe({
      next: p => console.log(p),
      error: e => console.error('Capturado en componente:', e.status)
    })

    this.pokeapiService.getList(ENDPOINTS.POKEMON, 20, 880).subscribe(results => {
      const requests$ = results.results.map(res => this.pokeapiService.getPokemon(res.name));
      
      forkJoin(requests$).subscribe({
        next: p => this.pokemons = p,
        error: e => console.error('Capturado en componente:', e.status)
      })
    })

    this.pokeapiService.getPokemon('blissey').subscribe(p => this.blissey = p)
    
    this.pokeapiService.getList(ENDPOINTS.MOVE, 20, 500).subscribe(results => {
      const requests$ = results.results.map(res => this.pokeapiService.getMove(res.name));
      
      forkJoin(requests$).subscribe({
        next: m => this.moves = m,
        error: e => console.error('Capturado en componente:', e.status)
      })
    })

    this.pokeapiService.getList(ENDPOINTS.ITEM, 20, 0).subscribe(results => {
      const requests$ = results.results.map(res => this.pokeapiService.getItem(res.name));
      
      forkJoin(requests$).subscribe({
        next: i => this.items = i,
        error: e => console.error('Capturado en componente:', e.status)
      })
    })

    this.pokeapiService.getList(ENDPOINTS.ABILITY, 20, 150).subscribe(results => {
      const requests$ = results.results.map(res => this.pokeapiService.getAbility(res.name));
      
      forkJoin(requests$).subscribe({
        next: a => this.abilities = a,
        error: e => console.error('Capturado en componente:', e.status)
      })
    })
  }
}
