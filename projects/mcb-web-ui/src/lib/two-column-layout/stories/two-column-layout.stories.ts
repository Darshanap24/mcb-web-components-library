import { TwoColumnLayoutComponent } from './../two-column-layout.component';
import { ButtonComponent } from './../../button/button.component';
import { GridComponent } from './../../grid/grid.component';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Two Column',
  argTypes: {},
  component: TwoColumnLayoutComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        TypographyComponent,
        GridComponent,
        TwoColumnLayoutComponent,
        ButtonComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '63e2449470516c0fc51e7af4',
      componentPath: '../two-column-layout.component'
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

export const TwoColumnLayout = args => ({
  component: TwoColumnLayoutComponent,
  template: `
    <dsm-two-column-layout
    [image]="image" [reverseColumn]="reverseColumn">
        <dsm-typography variant="body1">Dynamic Content Area - Add Content Here</dsm-typography>
    </dsm-two-column-layout>
    `,
  props: {
    ...args
  }
});

TwoColumnLayout.args = {
  image: 'assets/images/full_illustration_city.png',
  reverseColumn: false
};
