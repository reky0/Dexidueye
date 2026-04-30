import { Component, Input } from '@angular/core';
import { Item } from 'pokenode-ts';
import { IonCard, IonGrid, IonRow, IonCol, IonText, IonImg } from '@ionic/angular/standalone';

@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.component.html',
  styleUrls: ['./item-card.component.scss'],
  standalone: true,
  imports: [IonCard, IonGrid, IonRow, IonCol, IonText, IonImg],
})
export class ItemCardComponent {
  @Input() item!: Item;

  get name(): string {
    return this.item.name.replace('-', ' ');
  }

  get sprite(): string {
    return this.item.sprites.default ?? 'assets/images/item-placeholder.png';
  }

  get category(): string {
    return this.item.category.name.replace('-', ' ');
  }

  get description(): string {
    const entry = this.item.flavor_text_entries
      .find(e => e.language.name === 'en');
    return entry?.text ?? '—';
  }
}