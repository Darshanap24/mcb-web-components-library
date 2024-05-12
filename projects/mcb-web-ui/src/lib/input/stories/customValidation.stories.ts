import { CommonModule } from '@angular/common';
import { TypographyComponent } from '../../typography/typography.component';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { InputComponent } from '../input.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Input',
  argTypes: {
    label: {
      name: 'label',
      description: 'Used to add a label to input field element.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    placeholder: {
      name: 'placeholder',
      description: 'Used to add a placeholder to input field element.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    helpText: {
      name: 'helpText',
      description: 'Used to add a help text to input field element.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    disabled: {
      name: 'disabled',
      description: 'Used to disable the input element.',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    readOnly: {
      name: 'readOnly',
      description: 'Used to make the input field element as readonly.',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    showInfoIcon: {
      name: 'showInfoIcon',
      description: 'Used to show/hide info icon besides the input label',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    iconUrl: {
      name: 'iconUrl',
      description: 'Used to add a label to input field element.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    maxlength: {
      name: 'maxlength',
      description: 'Used to add a maximum length of input element.',
      control: { type: 'number' },
      table: {
        category: 'Attributes'
      }
    },
    minlength: {
      name: 'label',
      description: 'Used to add a minimum length of input element.',
      control: { type: 'number' },
      table: {
        category: 'Attributes'
      }
    },
    pattern: {
      name: 'pattern',
      description: 'Used to add a pattern validation on input element.',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    position: {
      name: 'position',
      description: 'Used to specify position of icon on input box.',
      control: { type: 'select', options: ['start', 'end'] },
      table: {
        category: 'Attributes'
      }
    },
    className: {
      name: 'className',
      description: 'Used to add class to input element.',
      control: { type: 'select', options: ['start', 'end'] },
      table: {
        category: 'Attributes'
      }
    },
    control: {
      name: 'control',
      description: 'Used to add form control object for form validation',
      control: { type: 'object' },
      table: {
        category: 'Attributes'
      }
    },
    customErrorMessage: {
      name: 'customErrorMessage',
      description: 'Used to add custom error message for form validation',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    change: { action: 'clicked' },
    keyUp: { action: 'keyup' },
    keyDown: { action: 'keyDown' },
    focus: { action: 'focus' },
    blur: { action: 'blur' },
    iconClick: { action: 'iconClick' }
  },
  component: InputComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [InputComponent, TypographyComponent],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '6205f41cb9abe6e3f1b78b9f',
      componentPath: '../input.component'
    },
    docs: {
      description: {
        component: ''
      },
      source: {
        type: 'auto'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const CustomValidation = args => ({
  component: InputComponent,
  template: `
    <div style="width: 320px">
    <dsm-input label="Label Name" helpText="" placeholder="Type here" [showInfoIcon]="true"
    [disabled]="false" [readOnly]="false" className="" [position]="position" customErrorMessage="Custom Error message"
    [iconUrl]="iconUrl" [control]="control" (handleChange)="handleChange" (handleKeyUp)="handleKeyUp" 
    (handleKeyDown)="handleKeyDown" (handleFocus)="handleFocus" (handleBlur)="handleBlur" (handleInputIconClick)="handleInputIconClick"></dsm-input>
    </div>`,
  props: {
    ...args,
    control: new FormControl('', [Validators.required, Validators.email])
  }
});
