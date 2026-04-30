import { Component, inject, Input } from '@angular/core';
import { Move } from 'pokenode-ts';
import {
  IonCard, IonGrid, IonRow, IonCol, IonText
} from '@ionic/angular/standalone';
import { TypeBadgeComponent } from '../../atoms/type-badge/type-badge.component';
import { BreakpointService } from 'src/app/core/services/breakpoint.service';

const TYPE_COLORS: Record<string, string> = {
  normal:   '#9FA19F',
  fire:     '#E62829',
  water:    '#2980EF',
  grass:    '#3FA129',
  electric: '#FAC000',
  ice:      '#3DCEF3',
  fighting: '#FF8000',
  poison:   '#9141CB',
  ground:   '#915121',
  flying:   '#81B9EF',
  psychic:  '#EF4179',
  bug:      '#91A119',
  rock:     '#AFA981',
  ghost:    '#704170',
  dragon:   '#5060E1',
  dark:     '#624D4E',
  steel:    '#60A1B8',
  fairy:    '#EF70EF',
};

@Component({
  selector: 'app-move-card',
  templateUrl: './move-card.component.html',
  styleUrls: ['./move-card.component.scss'],
  standalone: true,
  imports: [IonCard, IonGrid, IonRow, IonCol, IonText, TypeBadgeComponent],
})
export class MoveCardComponent {
  private breakpoints = inject(BreakpointService);
  readonly isSmall = this.breakpoints.isMdAndBelow;
  
  @Input() move!: Move;

  get type(): string {
    return this.move.type.name;
  }

  get typeColor(): string {
    return TYPE_COLORS[this.type] ?? '#9FA19F';
  }

  get cardBackground(): string {
    const color = this.typeColor;
    // hex → rgba al 8% sobre el glass base
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, 0.20)`;
  }

  get category(): string {
    return this.move.damage_class?.name ?? 'unknown';
  }

  get description(): string {
    const entry = this.move.flavor_text_entries
      .find(e => e.language.name === 'en');
    return entry?.flavor_text ?? '—';
  }

  get power(): string {
    return this.move.power != null ? `${this.move.power}` : '—';
  }

  get accuracy(): string {
    return this.move.accuracy != null ? `${this.move.accuracy}%` : '—';
  }

  get pp(): string {
    return this.move.pp != null ? `${this.move.pp}` : '—';
  }

  get categoryIcon(): string {
    return `assets/moves/icon/${this.category}.png`;
  }
}