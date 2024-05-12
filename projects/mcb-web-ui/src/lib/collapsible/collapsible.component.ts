import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'dsm-collapsible',
  templateUrl: './collapsible.component.html',
  styleUrls: ['./collapsible.component.scss']
})
export class CollapsibleComponent implements OnInit {

  @Input() collapse: boolean;
  @Input() title: string;

  constructor() { }

  ngOnInit(): void {
    this.collapse = false
  }

  toggleAccordion() {
    this.collapse = !this.collapse;
  }

}
