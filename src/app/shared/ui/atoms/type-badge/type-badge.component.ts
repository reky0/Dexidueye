import { Component, Input } from '@angular/core';
import { IonBadge, IonImg, IonText, IonGrid, IonRow } from '@ionic/angular/standalone';

@Component({
  selector: 'app-type-badge',
  templateUrl: './type-badge.component.html',
  styleUrls: ['./type-badge.component.scss'],
  standalone: true,
  imports: [IonRow, IonGrid, IonBadge, IonImg, IonText],
})
export class TypeBadgeComponent {
  @Input() type: string = 'normal';
  @Input() showIcon: boolean = false;
  @Input() onlyIcon: boolean = false;
}