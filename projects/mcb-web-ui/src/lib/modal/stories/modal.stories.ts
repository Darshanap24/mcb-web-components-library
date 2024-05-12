import { TypographyComponent } from './../../typography/typography.component';
import { ButtonComponent } from './../../button/button.component';
import { CardComponent } from './../../card/card.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { ModalComponent } from '../modal.component';

export default {
  title: 'Modal',
  component: ModalComponent,
  argTypes: {
    size: {
      description: 'Used to specify size of modal',
      control: { type: 'select', options: ['small', 'large'] },
      table: { category: 'Attributes' }
    },
    show: {
      description: 'Used to specify show/hide modal',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    title: {
      description: 'Used to specify title of modal',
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
      declarations: [
        ModalComponent,
        CardComponent,
        ButtonComponent,
        TypographyComponent
      ],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612e00eee1645717349ba64e',
      componentPath: '../modal.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const defaultModal = args => ({
  component: ModalComponent,
  template: `
        <dsm-button size="medium" variant="primary" (click)="showModal = !showModal">Click to open modal</dsm-button>
            <dsm-modal [show]="showModal" size="small" title="Title of the Modal" (close)="showModal = false">
            <dsm-typography color="support" variant="body2">Are you sure question?simply dummy text of the printing and typesetting industry. Lorem has been the industry's standard dummy text ever since the 1500s.</dsm-typography>
        </dsm-modal>
        `,
  props: {
    ...args
  }
});
