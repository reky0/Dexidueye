import { Component, Input, OnInit } from '@angular/core';
import { IonChip, IonText } from "@ionic/angular/standalone";

@Component({
  selector: 'app-effectiveness-chip',
  templateUrl: './effectiveness-chip.component.html',
  styleUrls: ['./effectiveness-chip.component.scss'],
  imports: [IonText, IonChip],
})
export class EffectivenessChipComponent  implements OnInit {
  @Input() amount: number = 1;
  resistance: string = "neutral"

  constructor() { 
    
  }

  ngOnInit() {
    switch (this.amount) {
      case 0: this.resistance = "immune"; break;
      case 0.25: this.resistance = "quarter"; break;
      case 0.5: this.resistance = "half"; break;
      case 1: this.resistance = "neutral"; break;
      case 2: this.resistance = "double"; break;
      case 4: this.resistance = "quad"; break;
    }
  }

}
