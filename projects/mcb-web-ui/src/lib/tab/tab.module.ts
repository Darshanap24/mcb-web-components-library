import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabComponent } from './tab.component';
import { TabBodyComponent } from './tab-body.component';
import { TabItemComponent } from './tab-item.component';
import { TabLabelComponent } from './tab-label.component';
import { TabLabelWBadgeComponent } from './tab-label-w-badge.component';
import { BadgeComponent } from '../badge/badge.component';
import { TypographyComponent } from '../typography/typography.component';

@NgModule({
  declarations: [
    TabComponent,
    TabBodyComponent,
    TabItemComponent,
    TabLabelComponent,
    TabLabelWBadgeComponent
  ],
  imports: [CommonModule],
  exports: [
    TabComponent,
    TabBodyComponent,
    TabItemComponent,
    TabLabelComponent,
    TabLabelWBadgeComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TabModule {}
