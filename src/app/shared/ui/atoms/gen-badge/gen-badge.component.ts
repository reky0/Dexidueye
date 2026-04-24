import { Component, Input } from '@angular/core';
import { IonBadge } from '@ionic/angular/standalone';

@Component({
  selector: 'app-gen-badge',
  templateUrl: './gen-badge.component.html',
  styleUrls: ['./gen-badge.component.scss'],
  standalone: true,
  imports: [IonBadge],
})
export class GenBadgeComponent {
  @Input() gen: number = 1;

  private static readonly ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX'];

  get label(): string {
    const roman = GenBadgeComponent.ROMAN[this.gen - 1] ?? this.gen;
    return `Gen ${roman}`;
  }
}