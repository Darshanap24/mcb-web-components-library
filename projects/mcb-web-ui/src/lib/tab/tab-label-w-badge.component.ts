import {
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
  ContentChild,
  Input
} from '@angular/core';

@Component({
  selector: 'dsm-tab-label-w-badge',
  template: `
    <ng-template>
      <dsm-badge color="danger" [text]="count"></dsm-badge>
    </ng-template>
  `
})
export class TabLabelWBadgeComponent implements OnInit {
  @ViewChild(TemplateRef)
  badgeContent: TemplateRef<any>;

  @Input() count: any;

  constructor() {}

  ngOnInit(): void {}
}
