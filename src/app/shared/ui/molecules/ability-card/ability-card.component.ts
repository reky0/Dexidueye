import { Component, Input } from '@angular/core';
import { Ability } from 'pokenode-ts';
import { IonCard, IonGrid, IonRow, IonCol, IonText } from '@ionic/angular/standalone';
import { GenBadgeComponent } from '../../atoms/gen-badge/gen-badge.component';

const GEN_MAP: Record<string, number> = {
  'generation-i':    1,
  'generation-ii':   2,
  'generation-iii':  3,
  'generation-iv':   4,
  'generation-v':    5,
  'generation-vi':   6,
  'generation-vii':  7,
  'generation-viii': 8,
  'generation-ix':   9,
};

@Component({
  selector: 'app-ability-card',
  templateUrl: './ability-card.component.html',
  styleUrls: ['./ability-card.component.scss'],
  standalone: true,
  imports: [IonCard, IonGrid, IonRow, IonCol, IonText, GenBadgeComponent],
})
export class AbilityCardComponent {
  @Input() ability!: Ability;

  get name(): string {
    return this.ability.name.replace('-', ' ');
  }

  get gen(): number {
    return GEN_MAP[this.ability.generation.name] ?? 0;
  }

  get description(): string {
    const entry = this.ability.flavor_text_entries
      .find(e => e.language.name === 'en');
    return entry?.flavor_text ?? '—';
  }
}