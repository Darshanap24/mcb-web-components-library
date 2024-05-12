import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { PasswordComponent } from './../password.component';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Password',
  argTypes: {
    label: {
      description: 'Used to add label to the input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    placeholder: {
      description: 'Used to add placeholder to the input element',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    helpText: {
      description: 'Used to add help text to the input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    disabled: {
      description: 'Used to disable the input field',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    readOnly: {
      description: 'Used to make input field read only',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    showInfoIcon: {
      description: 'Used to show/hide info icon after the input label',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    maxlength: {
      description: 'Used to specify maximum length of the input element',
      control: {
        type: 'number'
      },
      table: {
        category: 'Attributes'
      }
    },
    minlength: {
      description: 'Used to specify minimum length of the input field',
      control: {
        type: 'number'
      },
      table: {
        category: 'Attributes'
      }
    },
    pattern: {
      description: 'Used to add pattern validation to input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    customErrorMessage: {
      description: 'Used to add custom error message to the input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    control: {
      description: 'Used to add form control to the input field',
      control: {
        type: 'object'
      },
      table: {
        category: 'Attributes'
      }
    },
    className: {
      description: 'Used to add class name to the input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    change: { action: 'clicked' },
    keyUp: { action: 'keyup' },
    keyDown: { action: 'keyDown' },
    focus: { action: 'focus' },
    blur: { action: 'blur' }
  },
  component: PasswordComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [PasswordComponent, TypographyComponent],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '6205f42b2306926d87fc9f53',
      componentPath: '../password.component'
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

export const Password = args => ({
  component: PasswordComponent,
  template: `<div style='width:320px;'>
    <dsm-password label="Password" helpText="" placeholder="Enter password" [showInfoIcon]="false"
	[disabled]="false" [readOnly]="false" className="" customErrorMessage="" [control]="control"></dsm-password>
    </div>`,
  props: {
    ...args,
    control: new FormControl('', [Validators.required, Validators.minLength(6)])
  }
});
