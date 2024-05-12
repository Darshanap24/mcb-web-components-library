import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { TypographyComponent } from './../typography.component';

export default {
  title: 'Typography',
  component: TypographyComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, FormsModule, ReactiveFormsModule],
      declarations: [TypographyComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '627a00622e2fdb47d6613c05',
      componentPath: '../typography.component'
    },
    docs: {
      source: {
        type: 'code'
      }
    }
  }
};

export const Typography = (args: any) => ({
  component: TypographyComponent,
  template: `
    <div>
        <dsm-typography variant="hero" color="black" align="left">hero-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="hero" color="support" align="center">hero-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="hero" color="disabled" align="right">hero-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h1" color="black" align="left">h1-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h1" color="support" align="center">h1-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h1" color="disabled" align="right">h1-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h2" color="black" align="left">h2-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h2" color="support" align="center">h2-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h2" color="disabled" align="right">h2-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h3" color="black" align="left">h3-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h3" color="support" align="center">h3-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h3" color="disabled" align="right">h3-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h4" color="black" align="left">h4-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h4" color="support" align="center">h4-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="h4" color="disabled" align="right">h4-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body1" color="black" align="left">body-16px-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body1" color="support" align="center">body-16px-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body1" color="disabled" align="right">body-16px-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body1" fontWeight="bold" color="black" align="left">body-16px-bold-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body1" fontWeight="bold" color="support" align="center">body-16px-bold-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body1" fontWeight="bold" color="disabled" align="right">body-16px-bold-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body2" color="black" align="left">body-14px-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body2" color="support" align="center">body-14px-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body2" color="disabled" align="right">body-14px-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body2" fontWeight="bold" color="black" align="left">body-14px-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body2" fontWeight="bold" color="support" align="center">body-14px-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="body2" fontWeight="bold" color="disabled" align="right">body-14px-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="caption" color="black" align="left">caption-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="caption" color="support" align="center">caption-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="caption" color="disabled" align="right">caption-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="caption" fontWeight="bold" color="black" align="left">caption-bold-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="caption" fontWeight="bold" color="support" align="center">caption-bold-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="caption" fontWeight="bold" color="disabled" align="right">caption-bold-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subtitle" color="black" align="left">subtitle-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subtitle" color="support" align="center">subtitle-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subtitle" color="disabled" align="right">subtitle-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subtitle" fontWeight="bold" color="black" align="left">subtitle-bold-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subtitle" fontWeight="bold" color="support" align="center">subtitle-bold-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subtitle" fontWeight="bold" color="disabled" align="right">subtitle-bold-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" color="black" align="left">subheader-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" color="support" align="center">subheader-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" color="disabled" align="right">subheader-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" fontWeight="bold" color="black" align="left">subheader-bold-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" fontWeight="bold" color="support" align="center">subheader-bold-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" fontWeight="bold" color="disabled" align="right">subheader-bold-right-disabled</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" [uppercase]="uppercase" color="black" align="left">subheader-caps-left-black</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" [uppercase]="uppercase" color="support" align="center">subheader-caps-center-support</dsm-typography>
    </div>
    <div>
        <dsm-typography variant="subheader" [uppercase]="uppercase" color="disabled" align="right">subheader-caps-right-disabled</dsm-typography>
    </div>
    `,
  props: {
    ...args,
    content: 'This is typography content'
  }
});

Typography.args = {
  variant: 'body1',
  fontWeight: 'normal',
  align: 'left',
  color: 'black',
  display: 'block',
  uppercase: true,
  textColor: ''
};
