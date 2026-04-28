import { Component, Input, OnInit } from '@angular/core';
import { IonGrid, IonRow, IonCol, IonText } from "@ionic/angular/standalone";
import { PokemonStat } from 'pokenode-ts';
import { StatBarComponent } from "../../atoms/stat-bar/stat-bar.component";

@Component({
  selector: 'app-stat-block',
  templateUrl: './stat-block.component.html',
  styleUrls: ['./stat-block.component.scss'],
  imports: [IonText, IonGrid, IonCol, StatBarComponent, IonRow],
})
export class StatBlockComponent  implements OnInit {

  @Input() stats: PokemonStat[] | undefined = []
  // TODO: DELETE OPTIONAL TYPE {label:string,value:number}[], ITS JUST FOR TESTING
  // @Input() stats: {label:string,value:number}[] = []

  constructor() { }

  ngOnInit() {}

  get BST() {
    return this.stats?.reduce((sum, stat) => sum += stat.base_stat, 0)
  }
}
