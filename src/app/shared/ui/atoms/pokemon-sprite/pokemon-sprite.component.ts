import { Component, Input, OnInit } from '@angular/core';
import { IonImg } from "@ionic/angular/standalone";

@Component({
  selector: 'app-pokemon-sprite',
  templateUrl: './pokemon-sprite.component.html',
  styleUrls: ['./pokemon-sprite.component.scss'],
  imports: [IonImg],
})
export class PokemonSpriteComponent implements OnInit {

  @Input() id: number = 0;
  @Input() side: "front" | "back" = "front";
  @Input() gender: "male" | "female" = "male";
  @Input() shiny: boolean = false;

  constructor() { }

  ngOnInit() { }

  get spriteUrl(): string {
    const variant = 
      (this.side == "back" ? "/back" : '') + 
      (this.shiny ? '/shiny' : '') + 
      (this.gender == "female" ? "/female" : '');

    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon${variant}/${this.id}.png`;
  }

  onError(event: any) {
    event.target.src = 'assets/images/pokemon-placeholder.png';
  }
}
