import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../button.component';
import { Meta, moduleMetadata, Story } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

export default {
  title: 'Button',
  component: ButtonComponent,
  argTypes: {
    size: {
      name: 'size',
      description: 'Used to specify size of button',
      control: { type: 'select', options: ['small', 'medium', 'large'] },
      table: {
        category: 'Attributes'
      }
    },
    variant: {
      table: {
        category: 'Attributes'
      },
      name: 'variant',
      description: 'Used to specify style of button',
      control: {
        type: 'select',
        options: ['confirm', 'primary', 'secondary', 'link']
      }
    },
    disabled: {
      table: {
        category: 'Attributes'
      },
      name: 'disable',
      description: 'Used to disable button',
      control: { type: 'boolean' }
    },
    href: {
      table: {
        category: 'Attributes'
      },
      name: 'href',
      description: "Used to provide link to the button if it's type is link",
      control: { type: 'text' }
    },
    className: {
      table: {
        category: 'Attributes'
      },
      description: 'Used to give class to the button',
      control: { type: 'text' }
    },
    fullWidth: {
      table: {
        category: 'Attributes'
      },
      description: 'Used to create a fullwidth button',
      control: { type: 'boolean' }
    },
    type: {
      table: {
        category: 'Attributes'
      },
      description: 'Used to provide type of the button',
      control: { type: 'select', options: ['button', 'submit'] }
    },
    handleClick: {
      table: {
        category: 'Event Emitters'
      },
      control: { type: 'event' },
      action: 'clicked'
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [ButtonComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '',
      componentPath: '../button.component'
    },
    docs: {
      description: {
        inlineStories: true,
        component:
          'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima, quod, expedita nobis ad tenetur nisi assumenda totam ipsum nam voluptatum id suscipit voluptates delectus debitis voluptate iste facilis animi aperiam!'
      },
      source: {
        type: 'auto'
      }
    }
  }
};

export const secondaryButton = (args: any) => ({
  component: ButtonComponent,
  template:
    '<dsm-button size="medium" variant="secondary" [disabled]="false" className="" [fullWidth]="false" (handleClick)="handleClick">Button</dsm-button>',
  props: {
    ...args
  }
});
