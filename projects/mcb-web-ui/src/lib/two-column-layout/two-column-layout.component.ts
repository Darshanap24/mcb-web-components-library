import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'dsm-two-column-layout',
  templateUrl: './two-column-layout.component.html',
  styleUrls: ['./two-column-layout.component.scss']
})
export class TwoColumnLayoutComponent implements OnInit {
  @Input() image: string = '';
  @Input() reverseColumn: boolean = false;

  constructor() {}

  ngOnInit(): void {}
}
