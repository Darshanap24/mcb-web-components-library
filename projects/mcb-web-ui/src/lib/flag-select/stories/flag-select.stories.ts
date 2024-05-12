import { FlagSelectComponent } from '../flag-select.component';
import { TypographyComponent } from '../../typography/typography.component';
import { CheckboxComponent } from '../../checkbox/checkbox.component';
import { moduleMetadata } from '@storybook/angular';
import {
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Flag Select',
  argTypes: {
    label: {
      name: 'label',
      description: 'Used to specify label for select input field',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    placeholder: {
      name: 'placeholder',
      description: 'Used to specify placeholder for select input',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    disabled: {
      name: 'disabled',
      description: 'Used to disable select input',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    className: {
      name: 'className',
      description: 'Used to add class name to input field',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    control: {
      name: 'control',
      description: 'Used to add form control for select',
      control: { type: 'object' },
      table: {
        category: 'Attributes'
      }
    },
    Items: {
      name: 'Items',
      description: 'Used to provide a list of options in the dropdown',
      control: { type: 'array' },
      table: {
        category: 'Attributes'
      }
    },
    readOnly: {
      name: 'readOnly',
      description: 'Used to make the input readonly',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    name: {
      name: 'name',
      description: 'Used to set name for select input',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    showInfoIcon: {
      name: 'showInfoIcon',
      description: 'Used to show/hide info icon on select input label',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    variant: {
      description: 'Used to specify dropdown variant.',
      control: {
        type: 'select',
        options: ['flag', 'phone', 'currency']
      },
      table: {
        category: 'Attributes'
      }
    },
    withInput: {
      description: 'Used to allow input field with dropdown',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    showCodes: {
      description: 'Used to show phone codes according to the country.',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    columnFixed: {
      description: 'Used to make flag column fixed',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    }
  },
  component: FlagSelectComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule],
      declarations: [
        FlagSelectComponent,
        CheckboxComponent,
        TypographyComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '63f8ca3070516cd44a2541c0',
      componentPath: '../flag-select.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const FlagSelect = (args: any) => ({
  component: FlagSelectComponent,
  template: `
  <dsm-flag-select 
  label="Label Name" 
  variant="flag" 
  placeholder="Select" 
  [disabled]="false"
  [readOnly]="false" 
  className="" 
  [control]="control" 
  [withInput]="false" 
  [showCodes]="false"
  [columnFixed]="false"
  (onChange)="onChange" 
  (onSelectAll)="onSelectAll" 
  [showOptionList]="false"
  (onClearAll)="onClearAll">
  </dsm-flag-select>`,
  props: {
    ...args,
    control: new FormControl(null, [Validators.required])
  }
});
