import {
  Component,
  ContentChildren,
  OnInit,
  QueryList,
  TemplateRef,
  ViewChild
} from '@angular/core';

@Component({
  selector: 'dsm-tab-body',
  template: '<ng-template><ng-content></ng-content></ng-template>'
})
export class TabBodyComponent implements OnInit {
  @ViewChild(TemplateRef)
  bodyContent: TemplateRef<any>;
  constructor() {}

  ngOnInit(): void {}
}
