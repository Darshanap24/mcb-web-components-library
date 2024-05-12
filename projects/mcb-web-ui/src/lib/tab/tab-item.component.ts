import { Component, ContentChild, Input, OnInit } from '@angular/core';
import { TabBodyComponent } from './tab-body.component';
import { TabLabelComponent } from './tab-label.component';
import { TabLabelWBadgeComponent } from './tab-label-w-badge.component';

@Component({
  selector: 'dsm-tab-item',
  template: '<ng-content></ng-content>'
})
export class TabItemComponent implements OnInit {
  @Input()
  label: string;

  @Input()
  isActive: boolean;

  @ContentChild(TabBodyComponent)
  bodyComponent: TabBodyComponent;

  @ContentChild(TabLabelWBadgeComponent)
  badgeComponent: TabLabelWBadgeComponent;

  @ContentChild(TabLabelComponent)
  labelComponent: TabLabelComponent;

  constructor() {}

  ngOnInit(): void {}
}
