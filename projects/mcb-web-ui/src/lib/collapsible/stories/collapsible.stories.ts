import { DividerComponent } from './../../divider/divider.component';
import { TypographyComponent } from './../../typography/typography.component';
import { CollapsibleComponent } from './../collapsible.component';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Collapsible',
  component: CollapsibleComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        CollapsibleComponent,
        TypographyComponent,
        DividerComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612dfd9a6f7be112ac72a7fb',
      componentPath: '../collapsible.component'
    },
    docs: {
      source: {
        type: 'code'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const Collapsible = args => ({
  component: CollapsibleComponent,
  template: `<dsm-collapsible [title]="title" [collapse]="collapse">
        <dsm-typography variant="body2" color="support">Lorem Ipsum is simply dummy text of the printing and typesetting industry. </dsm-typography>
    </dsm-collapsible>`,
  props: {
    ...args
  }
});

Collapsible.args = {
  title: 'Collapsible title'
};
