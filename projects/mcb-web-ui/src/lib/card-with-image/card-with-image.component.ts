import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'dsm-card-with-image',
  templateUrl: './card-with-image.component.html',
  styleUrls: ['./card-with-image.component.scss']
})
export class CardWithImageComponent implements OnInit {
  @Input() image: string;
  @Input() title: string;
  @Input() description: string;
  @Input() buttonLabel: string;

  constructor() { }

  ngOnInit(): void {
  }

}
