import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { moduleMetadata } from "@storybook/angular";
import { DividerComponent } from '../divider.component';

export default {
    title: 'Divider',
    argTypes: {
        color: {
            control: { type: 'radio', options: ['dark', 'light'] }
        },
        state: {
            control: { type: 'radio', options: ['horizontal', 'vertical'] }
        }
    },
    component: DividerComponent,
    decorators: [
        moduleMetadata({
            declarations: [DividerComponent],
            schemas: [CUSTOM_ELEMENTS_SCHEMA]
        })
    ],

    parameters: {
        'in-dsm': {
            id: '612dfe358491b3ec4d4b7deb',
            componentPath: '../divider.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
}

export const defaultDivider = (args: any) => ({
    component: DividerComponent,
    props: {
        ...args
    }
})

defaultDivider.args = {
    color: 'dark',
    state: 'horizontal'
};