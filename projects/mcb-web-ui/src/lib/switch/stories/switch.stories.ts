import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { FormControl, Validators } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';
import { SwitchComponent } from '../switch.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export default {
    title: 'Switch',
    argTypes: {
        labelPosition: { control: { type: 'select', option: ['before', 'after'] } },
        onChange: { action: 'toggled' }
    },
    component: SwitchComponent,
    decorators: [
        moduleMetadata({
            imports: [CommonModule],
            declarations: [SwitchComponent, TypographyComponent],
            schemas: [CUSTOM_ELEMENTS_SCHEMA]
        })
    ],
    parameters: {
        'in-dsm': {
            id: '6220565cb8b62544fbbb986f',
            componentPath: '../switch.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
};

export const Switch = (args) => ({
    component: SwitchComponent,
    // template: `<dsm-switch [label]="label" [checked]="checked" [disabled]="disabled" [id]="id" [labelPosition]="labelPosition" (onChange)="onChange"></dsm-switch>`,
    props: {
        ...args
    }
});

Switch.args = {
    checked: false,
    label: 'Label Name',
    disabled: false,
    id: 'custom',
    labelPosition: 'after'
}
