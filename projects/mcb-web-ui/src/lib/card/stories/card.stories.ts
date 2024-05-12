import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { CardComponent } from '../card.component';

export default {
  title: 'Card',
  component: CardComponent,
  argTypes: {
    type: {
      decription: 'Used to specify type of card',
      table: {
        category: 'Attributes'
      },
      control: { type: 'select', options: ['default', 'header'] }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [CardComponent, TypographyComponent],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612dfdf2e67b3d10dae884aa',
      componentPath: '../card.component'
    },
    docs: {
      description: {
        component: ''
      },
      source: {
        type: 'auto'
      }
    }
  }
};

export const defaultCard = (args: any) => ({
  component: CardComponent,
  template: `<dsm-card type="default">
        <div style="height:180px; padding:15px">
            <dsm-typography variant="h3">{{content}} {{type}}</dsm-typography>
        </div>
    </dsm-card>`,
  props: {
    ...args,
    content: 'Card'
  }
});

defaultCard.args = {
  type: 'default'
};
