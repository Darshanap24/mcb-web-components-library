import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { GridComponent } from '../grid.component';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Grids',
  component: GridComponent,
  argsTypes: {
    noMargin: {
      name: 'noMargin',
      description: 'Used to remove the default margin from the grid container',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    className: {
      name: 'className',
      description: 'Used to add class to the grid container',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    columnSize: {
      name: 'columnSize',
      description: 'Used to specify items that will be wrapped in the grid',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [GridComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '624ece8c0040683aeb174598',
      componentPath: '../grid.component'
    },
    docs: {
      description: {
        component: `<p>DSM Grids are designed to handle the responsive aspects of the application with a minimum effort to write media queries.</p><p>Note - To utilize grids in your project adding a "grid-tile" class to all the grid items is mandatory. </p><h6>Grid classes according to breakpoints: </h6><p>These classes can be use to create grid tiles which can scale inside the container according to given device breakpoint.</p><p>Desktop: col-md-{{size}}</p> <p>Tablet: col-sm-{{size}}</p><p>Mobile: col-xs-{{size}}</p>`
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

export const Grid = args => ({
  component: GridComponent,
  props: {
    ...args
  },
  template: `<dsm-grid [className]="className" [noMargin]="noMargin" [columnSize]="columnSize" [rowSize]="rowSize">
    <div class="grid-tile tile col-md-4 col-sm-6 col-xs-4" >col-md-4, col-sm-6, col-xs-4</div>
    <div class="grid-tile tile col-md-2 col-sm-4 col-xs-4" >col-md-2, col-sm-4, col-xs-4</div>
    <div class="grid-tile tile col-md-2 col-sm-4 col-xs-4" >col-md-2, col-sm-4, col-xs-4</div>
    <div class="grid-tile tile col-md-2 col-sm-4 col-xs-4" >col-md-2, col-sm-4, col-xs-4</div>
    <div class="grid-tile tile col-md-2 col-sm-3 col-xs-4" >col-md-2, col-sm-3, col-xs-4</div>
    <div class="grid-tile tile col-md-5 col-sm-5 col-xs-4" >col-md-5, col-sm-5, col-xs-4</div>
    <div class="grid-tile tile col-md-1 col-sm-1 col-xs-2" >col-md-1, col-sm-1, col-xs-2</div>
    <div class="grid-tile tile col-md-2 col-sm-2 col-xs-2" >col-md-2, col-sm-2, col-xs-2</div>
    <div class="grid-tile tile col-md-2 col-sm-5 col-xs-2" >col-md-2, col-sm-5, col-xs-2</div>
    <div class="grid-tile tile col-md-2 col-sm-4 col-xs-4" >col-md-2, col-sm-4, col-xs-4</div>
    <div class="grid-tile tile col-md-2 col-sm-4 col-xs-4" >col-md-2, col-sm-4, col-xs-4</div>
    <div class="grid-tile tile col-md-3 col-sm-5 col-xs-2" >col-md-3, col-sm-5, col-xs-2</div>
    <div class="grid-tile tile col-md-7 col-sm-3 col-xs-2" >col-md-7, col-sm-3, col-xs-2</div>
    <div class="grid-tile tile col-md-12 col-sm-8 col-xs-4" >col-md-12, col-sm-8, col-xs-4</div>
  </dsm-grid>`
});

Grid.args = {
  columnSize: 6,
  rowSize: 2
};
