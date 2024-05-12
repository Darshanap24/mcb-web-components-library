import { FooterComponent } from './../../footer/footer.component';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormControl
} from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { GridComponent } from './../../grid/grid.component';
import { ButtonComponent } from './../../button/button.component';
import { InputComponent } from '../../input/input.component';
import { TypographyComponent } from './../../typography/typography.component';
import { PasswordComponent } from './../../password/password.component';
import { LoginPageComponent } from '../login-page.component';
import { Dimensions } from '../../../constants/viewPortsDimensions';
import { CheckboxComponent } from '../../checkbox/checkbox.component';

export default {
  title: 'Login-page',
  component: LoginPageComponent,
  argTypes: {
    coverImage: {
      name: 'coverImage',
      description: 'Used to set coverImage for login page',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    title: {
      name: 'title',
      description: 'Used to set title of login page',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    logo: {
      name: 'logo',
      description: 'Used to set logo of login page',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    userName: {
      name: 'userName',
      description: 'Used to set default username for input field',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    password: {
      name: 'password',
      description: 'Used to set default password for input field',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    showForgotPassword: {
      name: 'showForgotPassword',
      description: 'Used to show/hide forgot password link from the page',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    forgotPasswordPageLink: {
      name: 'forgotPasswordPageLink',
      description: 'Used to set forgot password page url',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [
        LoginPageComponent,
        ButtonComponent,
        InputComponent,
        PasswordComponent,
        GridComponent,
        TypographyComponent,
        CheckboxComponent,
        FooterComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],

  parameters: {
    'in-dsm': {
      id: '619dd7fec2042989ec0508f3',
      componentPath: '../login-page.component'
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

export const defaultLoginPage = args => ({
  component: LoginPageComponent,
  template: `<dsm-login-page coverImage="assets/images/full_illustration_city.png" title="Welcome to workplace" logo="assets/icons/default_Logo.svg"
    description="'A messaging network for secure transmit of information and instructions through a standardized system of codes." (submitForm)="submitForm($event)" 
    userName="Test" password="123456" [showForgotPassword]="true" forgotPasswordPageLink="#">
      <div content style="margin-top: 16px">
        <dsm-checkbox text="Dynamic content goes here" [control]="checkboxControl"></dsm-checkbox>
      </div>
    </dsm-login-page>`,
  props: {
    ...args,
    checkboxControl: new FormControl('')
  }
});
