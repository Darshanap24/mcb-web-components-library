import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { CheckboxComponent } from '../checkbox.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export default {
  title: 'Checkbox',
  argTypes: {
    name: {
      decription: 'Used to specify name attribute for checkbox element',
      table: {
        category: 'Attributes'
      },
      control: { type: 'text' }
    },
    text: {
      decription: 'Used to specify label of checkbox',
      table: {
        category: 'Attributes'
      },
      control: { type: 'text' }
    },
    checked: {
      decription: 'Used to control checked/unchecked state of checkbox',
      table: {
        category: 'Attributes'
      },
      control: { type: 'boolean' }
    },
    disabled: {
      decription: 'Used to disable checkbox',
      table: {
        category: 'Attributes'
      },
      control: { type: 'boolean' }
    },
    control: {
      decription: 'Used to set form control for checkbox',
      table: {
        category: 'Attributes'
      },
      control: { type: 'object' }
    },
    id: {
      decription: 'Used to set id for checkbox',
      table: {
        category: 'Attributes'
      },
      control: { type: 'text' }
    },
    onChange: { action: 'clicked' }
  },
  component: CheckboxComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [CheckboxComponent, TypographyComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '612dfd728491b383244b7de7',
      componentPath: '../checkbox.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const defaultCheckbox = (args: any) => ({
  component: CheckboxComponent,
  template: `<dsm-checkbox style="{padding: 8px;}" name="checkme" text="Check me" [checked]="false" [disabled]="false" [control]="control" id=""></dsm-checkbox>`,
  props: {
    ...args,
    control: new FormControl({ value: false, disabled: false }, [
      Validators.required
    ])
  }
});
