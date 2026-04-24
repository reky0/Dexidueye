import { Component, Input, OnInit } from '@angular/core';
import { IonCard, IonText, IonImg, IonGrid, IonRow, IonCol } from "@ionic/angular/standalone";
import { ENDPOINTS } from 'pokenode-ts';
import { PokemonSpriteComponent } from "../../atoms/pokemon-sprite/pokemon-sprite.component";
import { TypeBadgeComponent } from "../../atoms/type-badge/type-badge.component";
import { GenBadgeComponent } from "../../atoms/gen-badge/gen-badge.component";

@Component({
  selector: 'app-pokemon-card',
  templateUrl: './pokemon-card.component.html',
  styleUrls: ['./pokemon-card.component.scss'],
  imports: [IonCol, IonRow, IonImg, IonText, IonCard, PokemonSpriteComponent, IonGrid, TypeBadgeComponent, GenBadgeComponent],
})
export class PokemonCardComponent  implements OnInit {
  @Input() id: number = 1;
  @Input() name: string = "";
  @Input() types: string[] = [];
  @Input() gen: number = 0;

  constructor() { }

  ngOnInit() {}

}
