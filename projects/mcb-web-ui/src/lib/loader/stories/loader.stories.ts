import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { LoaderComponent } from './../loader.component';

export default {
  title: 'Loader',
  component: LoaderComponent,
  argTypes: {
    size: {
      description: 'Used to specify size of loader',
      control: {
        type: 'select',
        options: ['large', 'medium', 'small']
      },
      table: { category: 'Attributes' }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [LoaderComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612e00d48002671bb69a20db',
      componentPath: '../loader.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const Loader = args => ({
  component: LoaderComponent,
  template: `<dsm-loader size="large"></dsm-loader>`,
  props: {
    ...args
  }
});
