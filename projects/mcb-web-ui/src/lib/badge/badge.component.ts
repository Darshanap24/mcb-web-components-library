import { Component, Input, OnInit } from '@angular/core';

type BadgeColors = 'info' | 'success' | 'warning' | 'danger' | 'secondary' | 'counter'

@Component({
  selector: 'dsm-badge',
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss']
})
export class BadgeComponent implements OnInit {
  @Input() color: BadgeColors = 'counter';
  @Input() text: string = '';

  constructor() { }

  ngOnInit(): void {
  }

}
