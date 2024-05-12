import { ButtonComponent } from './../../button/button.component';
import { CardWithImageComponent } from './../card-with-image.component';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export default {
  title: 'Card with image',
  argTypes: {
    image: {
      description: 'Used to add image to card',
      table: {
        category: 'Attributes'
      },
      control: {
        type: 'text'
      }
    },
    title: {
      description: 'Used to add card title',
      table: {
        category: 'Attributes'
      },
      control: {
        type: 'text'
      }
    },
    description: {
      description: 'Used to add card description',
      table: {
        category: 'Attributes'
      },
      control: {
        type: 'text'
      }
    },
    buttonLabel: {
      description: 'Used to specify card button label',
      table: {
        category: 'Attributes'
      },
      control: {
        type: 'text'
      }
    },
    onChange: { action: 'clicked' }
  },
  component: CardWithImageComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        CardWithImageComponent,
        TypographyComponent,
        ButtonComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '6433abe80ba2b99ca53adf30',
      componentPath: '../card-with-image.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const CardWithImage = (args: any) => ({
  component: CardWithImageComponent,
  template: `<dsm-card-with-image image="assets/images/settings_camera-settings.svg" title="Punch" description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet iste quidem aliquam quibusdam eveniet illo ad sunt quo libero saepe soluta error, deleniti doloribus ab magni quis sit dicta inventore?" buttonLabel="More Info"></dsm-card-with-image>`,
  props: {
    ...args
  }
});
