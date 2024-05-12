import { TypographyComponent } from './../../typography/typography.component';
import { CheckboxComponent } from './../../checkbox/checkbox.component';
import { DropdownComponent } from '../dropdown.component';
import { moduleMetadata } from '@storybook/angular';
import {
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';
import {
  FullscreenOverlayContainer,
  OverlayContainer,
  OverlayModule
} from '@angular/cdk/overlay';
import { DropdownOverlayComponent } from '../../dropdown-overlay/dropdown-overlay.component';
import { DropdownTriggerForDirective } from 'projects/mcb-web-ui/src/lib/dropdown-overlay/dropdown-trigger-for.directive';

export default {
  title: 'Dropdown',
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
    showIcons: {
      name: 'showIcons',
      description: 'Used to show/hide icons in options of the dropdown',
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
    allowSelectAll: {
      name: 'allowSelectAll',
      description:
        'Used to show/hide select all button from multi-select dropdown',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    allowClearAll: {
      name: 'allowClearAll',
      description:
        'Used to show/hide clear all button from multi-select dropdown',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    multiple: {
      name: 'multiple',
      description: 'Used to switch from single select to multi-select dropdown',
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
    }
  },
  component: DropdownComponent,
  decorators: [
    moduleMetadata({
      imports: [FormsModule, ReactiveFormsModule, OverlayModule],
      declarations: [
        DropdownComponent,
        CheckboxComponent,
        TypographyComponent,
        DropdownOverlayComponent,
        DropdownTriggerForDirective
      ],
      providers: [
        { provide: OverlayContainer, useClass: FullscreenOverlayContainer }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '63f8ca03deb1c1372e8dcb86',
      componentPath: '../dropdown.component'
    },
    docs: {
      description: {
        component:
          'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima, quod, expedita nobis ad tenetur nisi assumenda totam ipsum nam voluptatum id suscipit voluptates delectus debitis voluptate iste facilis animi aperiam!'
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

var listItems = [
  {
    id: 1,
    title: 'Audi',
    icon: 'assets/images/placeholder_icon.svg',
    checked: false,
    name: 'audi'
  },
  {
    id: 2,
    title: 'Benz',
    icon: 'assets/images/placeholder_icon.svg',
    disabled: true,
    checked: false,
    name: 'benz'
  },
  {
    id: 3,
    title: 'BMW',
    icon: 'assets/images/placeholder_icon.svg',
    checked: false,
    name: 'bmw'
  },
  {
    id: 4,
    title: 'Hyundai',
    icon: 'assets/images/placeholder_icon.svg',
    checked: false,
    name: 'hyundai'
  },
  {
    id: 5,
    title: 'Mahindra',
    icon: 'assets/images/placeholder_icon.svg',
    checked: false,
    name: 'mahindra'
  },
  {
    id: 6,
    title: 'Suzuki',
    icon: 'assets/images/placeholder_icon.svg',
    checked: false,
    name: 'suzuki'
  }
];

export const Select = (args: any) => ({
  component: DropdownComponent,
  template: `
  <div style="width: 320px">
  <dsm-dropdown label="Label Name" placeholder="Select" [disabled]="false" className="" [control]="control"
  [showIcons]="false" [Items]="Items" [readOnly]="false" [allowSelectAll]="true" name="custom-select" [allowClearAll]="true" 
  [multiple]="false" (onChange)="onChange" (onSelectAll)="onSelectAll" (onClearAll)="onClearAll"></dsm-dropdown>
  </div>`,
  props: {
    ...args,
    control: new FormControl(listItems[1], [Validators.required]),
    Items: listItems
  }
});
