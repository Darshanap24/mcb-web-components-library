import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';

@Component({
  selector: 'dsm-tab-label',
  template: `
    <ng-template>
      <a class="link">
        <dsm-typography
          variant="body1"
          class="text"
          display="block"
          textColor="#2E3031"
          ><ng-content></ng-content
        ></dsm-typography>
      </a>

      <!-- [color]="item.active == true ? 'black' : 'support'" -->
    </ng-template>
  `,
  styleUrls: ['./tab.component.scss']
})
export class TabLabelComponent implements OnInit {
  @ViewChild(TemplateRef)
  labelContent: TemplateRef<any>;

  constructor() {}

  ngOnInit(): void {}
}
