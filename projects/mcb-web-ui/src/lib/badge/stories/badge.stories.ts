import { BadgeComponent } from './../badge.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

export default {
  title: 'Badge',
  component: BadgeComponent,
  argTypes: {
    color: {
      description: 'Used to specify color of Badge',
      control: {
        type: 'select',
        options: [
          'info',
          'success',
          'warning',
          'danger',
          'secondary',
          'counter'
        ]
      },
      table: {
        category: 'Attributes'
      }
    },
    text: {
      description: 'Used to specify text inside badge',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [BadgeComponent],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '624ada29f886304f98e82274',
      componentPath: '../badge.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const defaultBadge = (args: any) => ({
  component: BadgeComponent,
  template: '<dsm-badge color="counter" text="8"></dsm-badge>',
  props: {
    ...args
  }
});
