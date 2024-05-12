import { TypographyComponent } from './../../typography/typography.component';
import { CardComponent } from './../../card/card.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DatepickerComponent } from '../datepicker.component';
import {
  FormControl,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { AllowOnlyDateDirective } from '../../../directives/allowOnlyDate.directive';
import { OnlyNumberDirective } from '../../../directives/allowOnlyNumbers.directive';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Datepicker',
  component: DatepickerComponent,
  argTypes: {
    label: {
      description: 'Used to specify label for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    multiselect: {
      description: 'Used to specify whether to allow range selection',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    currentSelectedDate: {
      description: 'Used to set current selected date',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    showCalendar: {
      description: 'Used to show/hide calendar',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    helpText: {
      description: 'Used to specify help text for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    placeholder: {
      description: 'Used to specify placeholder for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    disabled: {
      description: 'Used to disable input field',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    readOnly: {
      description: 'Used to set input field to readOnly',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    className: {
      description: 'Used to specify class name for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    name: {
      description: 'Used to create name attribute for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    id: {
      description: 'Used to create id attribute for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    value: {
      description: 'Used to add value attribute for input field',
      control: {
        type: 'text'
      },
      table: {
        category: 'Attributes'
      }
    },
    control: {
      description: 'Used to create form control to input field for validation',
      control: {
        type: 'object'
      },
      table: {
        category: 'Attributes'
      }
    },
    showInfoIcon: {
      description: 'Used to show/hide info icon after input label',
      control: {
        type: 'boolean'
      },
      table: {
        category: 'Attributes'
      }
    },
    getDatesSelected: { action: 'Date selected' }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [
        DatepickerComponent,
        CardComponent,
        TypographyComponent,
        AllowOnlyDateDirective,
        OnlyNumberDirective
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '6205f4091054b3af881f11b1',
      componentPath: '../datepicker.component'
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

export const defaultDatepicker = args => ({
  component: DatepickerComponent,
  template: `<div>
    <dsm-datepicker [multiselect]="false" [currentSelectedDate]="currentSelectedDate" [showCalendar]="false"
    label="Label Name" helpText="Date Format : DD/MM/YYYY" placeholder="DD/MM/YYYY" [disabled]="false" [readOnly]="false"
    className="" name="date-input" id="date-input" value="" [control]="control"></dsm-datepicker>
    </div>`,
  props: {
    ...args,
    currentSelectedDate: new Date(),
    control: new FormControl('', [Validators.required])
  }
});
