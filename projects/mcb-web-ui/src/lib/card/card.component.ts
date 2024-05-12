import { Component, Input, OnInit } from '@angular/core';
type CardType = 'default' | 'header'
@Component({
  selector: 'dsm-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {
  @Input() type: CardType;
  constructor() {
    this.type = 'default'
  }

  ngOnInit(): void {
  }

}
