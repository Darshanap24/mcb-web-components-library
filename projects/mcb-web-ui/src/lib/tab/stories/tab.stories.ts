import { CommonModule } from '@angular/common';
import { BadgeComponent } from './../../badge/badge.component';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { TabComponent } from '../tab.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TabBodyComponent } from '../tab-body.component';
import { TabLabelComponent } from '../tab-label.component';
import { TabItemComponent } from '../tab-item.component';
import { TabLabelWBadgeComponent } from '../tab-label-w-badge.component';

export default {
  title: 'Tab',
  component: TabComponent,
  argTypes: {
    onClick: { action: 'clicked' },
    activateTab: { action: 'active' }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        TabComponent,
        TabBodyComponent,
        TabLabelComponent,
        TabItemComponent,
        TabLabelWBadgeComponent,
        TypographyComponent,
        BadgeComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],

  parameters: {
    'in-dsm': {
      id: '612e03a7c069854c579e9949',
      componentPath: '../tab.component'
    },
    docs: {
      description: {
        component: `DSM tabs organize content into separate views where only one view can be visible at a time. Each tab's label is shown in the tab header and the active tab's label is designated with the animated ink bar.`
      },
      source: {
        type: 'auto'
      }
    }
  }
};

export const defaultTab = args => ({
  component: TabComponent,
  template: `<dsm-tab>
      <dsm-tab-item>
        <dsm-tab-label>First tab</dsm-tab-label>
        <dsm-tab-body>
          I am first content
        </dsm-tab-body>
      </dsm-tab-item>
      <dsm-tab-item>
        <dsm-tab-label>Second tab</dsm-tab-label>
        <dsm-tab-label-w-badge [count]="10"></dsm-tab-label-w-badge>
        <dsm-tab-body>
          I am second content
        </dsm-tab-body>
      </dsm-tab-item>
      <dsm-tab-item>
        <dsm-tab-label>Third tab</dsm-tab-label>
        <dsm-tab-body>
          I am Third content
        </dsm-tab-body>
      </dsm-tab-item>
    </dsm-tab>`,
  props: {
    ...args
  }
});
