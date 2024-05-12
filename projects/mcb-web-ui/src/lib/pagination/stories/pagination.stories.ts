import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { PaginationComponent } from '../pagination.component';

export default {
  title: 'Pagination',
  argTypes: {
    variant: {
      description: 'Used to specify type of pagination',
      control: { type: 'select', options: ['number', 'dot'] },
      table: { category: 'Attributes' }
    },
    currentPage: {
      description: 'Used to specify current page of pagination',
      control: { type: 'number' },
      table: { category: 'Attributes' }
    },
    rowsPerPage: {
      description: 'Used to specify rows per page in pagination',
      control: { type: 'number' },
      table: { category: 'Attributes' }
    },
    pagesToShow: {
      description:
        'Used to specify pages to show in a single frame in pagination',
      control: { type: 'number' },
      table: { category: 'Attributes' }
    },
    rows: {
      description: 'Used to specify rows per page in pagination',
      control: { type: 'number' },
      table: { category: 'Attributes' }
    },
    showActionButtons: {
      description: 'Used to show/hide action buttons in pagination',
      control: { type: 'boolean' },
      table: { category: 'Attributes' }
    },
    onChangePage: { action: 'clicked' }
  },
  component: PaginationComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [PaginationComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],

  parameters: {
    'in-dsm': {
      id: '612e021b800267a4b19a20e1',
      componentPath: '../pagination.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    }
  }
};

export const numberPagination = args => ({
  component: PaginationComponent,
  template: `<dsm-pagination variant="number" [currentPage]="1" [rowsPerPage]="10" [pagesToShow]="3" [rows]="100" [showActionButtons]="false"></dsm-pagination>`,
  props: {
    ...args
  }
});
