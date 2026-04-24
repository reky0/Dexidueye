import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TypeChartService {

  private readonly TYPES = [
    'normal', 'fire', 'water', 'grass', 'electric', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
  ];

  // Matriz estática — solo excepciones al ×1
  private CHART: Record<string, Record<string, number>> = {
    normal:   { rock: .5, ghost: 0, steel: .5},
    fire:     { fire: .5, water: .5, grass: 2, ice: 2, bug: 2, rock: .5, dragon: .5, steel: 2 },
    water:    { fire: 2, water: .5, grass: .5, ground: 2, rock: 2, dragon: .5 },
    electric: { water: 2, electric: .5, grass: .5, ground: 0, flying: 2, dragon: .5 },
    grass:    { fire: .5, water: 2, grass: .5, poison: .5, ground: 2, flying: .5, bug: .5, rock: 2, dragon: .5, steel: .5 },
    ice:      { fire: .5, water: .5, grass: 2, ice: .5, ground: 2, flying: 2, dragon: 2, steel: .5 },
    fighting: { normal: 2, ice: 2, poison: .5, flying: .5, psychic: .5, bug: .5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: .5 },
    poison:   { grass: 2, poison: .5, ground: .5, rock: .5, ghost: .5, steel: 0, fairy: 2 },
    ground:   { fire: 2, electric: 2, grass: .5, poison: 2, flying: 0, bug: 2, rock: .5, steel: 2 },
    flying:   { electric: .5, grass: 2, fighting: 2, bug: 2, rock: .5, steel: .5 },
    psychic:  { fighting: 2, poison: 2, psychic: .5, dark: 0, steel: .5 },
    bug:      { fire: .5, grass: 2, fighting: .5, poison: .5, flying: .5, psychic: 2, ghost: .5, dark: 2, steel: .5, fairy: .5 },
    rock:     { fire: 2, ice: 2, fighting: .5, ground: .5, flying: 2, bug: 2, steel: .5 },
    ghost:    { normal: 0, psychic: 2, ghost: 2, dark: .5 },
    dragon:   { dragon: 2, steel: .5, fairy: 0 },
    dark:     { fighting: .5, psychic: 2, ghost: 2, dark: .5, fairy: .5 },
    steel:    { fire: .5, water: .5, electric: .5, ice: 2, rock: 2, steel: .5, fairy: 2 },
    fairy:    { fire: .5, fighting: 2, poison: .5, dragon: 2, dark: 2, steel: .5, },
  };

  // Multiplicador de un atacante contra un defensor
  private getMultiplier(attacker: string, defender: string): number {
    return this.CHART[attacker]?.[defender] ?? 1;
  }

  // Multiplicador de un atacante contra una combinación de tipos
  getCombinedMultiplier(attacker: string, defenderTypes: string[]): number {
    return defenderTypes.reduce((acc, defender) => 
      acc * this.getMultiplier(attacker, defender), 1
    );
  }

  // Mapa completo: tipo atacante → multiplicador, dado uno o dos tipos defensores
  getDefenseChart(defenderTypes: string[]): Record<string, number> {
    const defenseChart: Record<string, number> = {};

    for (const attacker of this.TYPES) {
      defenseChart[attacker] = this.getCombinedMultiplier(attacker, defenderTypes);
    }

    return defenseChart;
  }

  // Filtros sobre el mapa resultante
  // > ×1
  getWeaknesses(defenderTypes: string[]): Record<string, number> {
    const defenseChart: Record<string, number> = this.getDefenseChart(defenderTypes);

    return Object.fromEntries(
      Object.entries(defenseChart).filter(([_, mult]) => mult > 1)
    );
  } 
  
  // < ×1, > ×0
  getResistances(defenderTypes: string[]): Record<string, number> {
    const defenseChart: Record<string, number> = this.getDefenseChart(defenderTypes);

    return Object.fromEntries(
      Object.entries(defenseChart).filter(([_, mult]) => mult < 1 && mult > 0)
    );
  } 
  
  // = ×0
  getImmunities(defenderTypes: string[]): Record<string, number> {
    const defenseChart: Record<string, number> = this.getDefenseChart(defenderTypes);

    return Object.fromEntries(
      Object.entries(defenseChart).filter(([_, mult]) => mult == 0)
    );
  }

  getDefenseSummary(defenderTypes: string[]) {
    const defenseChart = this.getDefenseChart(defenderTypes);

    return {
      weaknesses: Object.fromEntries(Object.entries(defenseChart).filter(([_, mult]) => mult > 1)),
      resistances: Object.fromEntries(Object.entries(defenseChart).filter(([_, mult]) => mult < 1 && mult > 0)),
      immunities: Object.fromEntries(Object.entries(defenseChart).filter(([_, mult]) => mult == 0))
    }
  }
}