import { Component, Input } from '@angular/core';
import { Pokemon } from 'pokenode-ts';
import { IonCard, IonGrid, IonRow, IonCol, IonText } from '@ionic/angular/standalone';
import { PokemonSpriteComponent } from '../../atoms/pokemon-sprite/pokemon-sprite.component';
import { GenBadgeComponent } from '../../atoms/gen-badge/gen-badge.component';

@Component({
  selector: 'app-pokemon-card',
  templateUrl: './pokemon-card.component.html',
  styleUrls: ['./pokemon-card.component.scss'],
  standalone: true,
  imports: [IonCard, IonGrid, IonRow, IonCol, IonText, PokemonSpriteComponent, GenBadgeComponent],
})
export class PokemonCardComponent {
  @Input() pokemon!: Pokemon;
  @Input() gen: number = 0;
  @Input() variant: 'grid' | 'list' = 'grid';

  get id(): number {
    return this.pokemon.id;
  }

  get name(): string {
    return this.pokemon.name;
  }

  get types(): string[] {
    return this.pokemon.types
      .sort((a, b) => a.slot - b.slot)
      .map(t => t.type.name);
  }

  get stripeClass(): string {
    return 'card__type-stripe--' + this.types.join('--');
  }

  get typesLabel(): string {
    return this.types
      .map(t => t.charAt(0).toUpperCase() + t.slice(1))
      .join(' / ');
  }
}