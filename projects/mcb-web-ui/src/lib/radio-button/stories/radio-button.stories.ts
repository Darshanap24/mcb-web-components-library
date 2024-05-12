import { FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from "@storybook/angular";
import { RadioButtonComponent } from "../radio-button.component";
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export default {
    title: 'Radio-button',
    argTypes: { onChange: { action: 'clicked' } },
    component: RadioButtonComponent,
    decorators: [
        moduleMetadata({
            imports: [FormsModule, ReactiveFormsModule],
            declarations: [RadioButtonComponent, TypographyComponent],
            schemas: [CUSTOM_ELEMENTS_SCHEMA]
        })
    ],

    parameters: {
        'in-dsm': {
            id: '612e034c6f7be1ccc072b1dc',
            componentPath: '../radio-button.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
}

export const defaultRadioButton = (args) => ({
    component: RadioButtonComponent,
    template: `<dsm-radio-button [options]="options" [name]="name" [inline]="inline" [value]="value" [control]="control"></dsm-radio-button>`,
    props: {
        ...args
    }
})

var options = [{
    id: 1,
    title: 'Male',
}, {
    id: 2,
    title: 'Female'
}, {
    id: 3,
    title: 'Prefer not to say',
    disabled: false,
}];

defaultRadioButton.args = {
    options: options,
    control: new FormControl('', [Validators.required]),
    name: 'Gender',
    value: 'Male'
};

export const inlineRadioButton = (args) => ({
    component: RadioButtonComponent,
    template: `<dsm-radio-button [options]="options" [name]="name" [inline]="inline" [value]="value" [control]="control"></dsm-radio-button>`,
    props: {
        ...args
    }
})

inlineRadioButton.args = {
    options: options,
    name: 'Gender',
    control: new FormControl('', [Validators.required]),
    inline: true
};


export const disabledRadioButton = (args) => ({
    component: RadioButtonComponent,
    template: `<dsm-radio-button [options]="options" [name]="name" [inline]="inline" [value]="value" [control]="control"></dsm-radio-button>`,
    props: {
        ...args
    }
})
var disabledOptions = [{
    id: 1,
    title: 'Male',
}, {
    id: 2,
    title: 'Female'
}, {
    id: 3,
    title: 'Prefer not to say',
    disabled: true,
}];

disabledRadioButton.args = {
    options: disabledOptions,
    name: 'Gender',
    control : new FormControl('')
};