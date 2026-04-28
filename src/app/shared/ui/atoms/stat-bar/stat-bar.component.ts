import { Component, Input, OnInit } from '@angular/core';
import { IonText } from "@ionic/angular/standalone";

@Component({
  selector: 'app-stat-bar',
  templateUrl: './stat-bar.component.html',
  styleUrls: ['./stat-bar.component.scss'],
  imports: [IonText],
})
export class StatBarComponent implements OnInit {

  @Input() label: string = '';
  @Input() value: number = 0;
  @Input() max: number = 255;
  @Input() showBar: boolean = true;

  constructor() { }

  ngOnInit() { }

  get percentage(): number {
    return Math.min((this.value / this.max) * 100, 100);
  }

  get color(): string {
    if (this.value < 30) return '#E84040';
    if (this.value < 60) return '#F08030';
    if (this.value < 80) return '#F8D030';
    if (this.value < 100) return '#A8D050';
    return '#78C850';
  }
}
