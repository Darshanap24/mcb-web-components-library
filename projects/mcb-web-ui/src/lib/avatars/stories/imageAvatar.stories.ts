import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { AvatarsComponent } from './../../avatars/avatars.component';
import { TypographyComponent } from './../../typography/typography.component';

export default {
  title: 'Avatar',
  argTypes: {
    size: {
      description: 'Used to specify the size of avatar.',
      control: { type: 'select', options: ['small', 'medium', 'large'] },
      table: {
        category: 'Attributes'
      }
    },
    variant: {
      description: 'Used to specify the type of avatar.',
      control: { type: 'select', options: ['icon', 'image', 'initials'] },
      table: {
        category: 'Attributes'
      }
    },
    first_name: {
      description: 'Used to generate first name initial of the user.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    last_name: {
      description: 'Used to generate last name initial of the user.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    imageUrls: {
      description: 'Used to create user profile picture for avatar.',
      control: { type: 'file', accept: 'image/*' },
      table: {
        category: 'Attributes'
      }
    }
  },
  component: AvatarsComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [TypographyComponent],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '61692f31b5aa2ad20a0c8594',
      componentPath: '../avatars.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const image = (args: any) => ({
  component: AvatarsComponent,
  template:
    '<dsm-avatars size="small" variant="image" [imageUrls]="imageUrls" first_name="" last_name=""></dsm-avatars>',
  props: {
    ...args,
    imageUrls: ['assets/images/avatar-image-32px-2x.png']
  }
});

export const initials = (args: any) => ({
  component: AvatarsComponent,
  template:
    '<dsm-avatars [size]="size" [variant]="variant" [imageUrls]="imageUrls" [first_name]="first_name" [last_name]="last_name"></dsm-avatars>',
  props: {
    ...args
  }
});

initials.args = {
  size: 'small',
  variant: 'initials',
  first_name: 'Test',
  last_name: 'User'
};
