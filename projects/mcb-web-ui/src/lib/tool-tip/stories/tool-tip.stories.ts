import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from "@storybook/angular";
import { ToolTipComponent } from '../tool-tip.component';

export default {
    title: 'Tooltip',
    argTypes: {
        position: {
            control: { type: 'select', options: ['left', 'right', 'top', 'bottom'] }
        },
        toggle: {
            control: { type: 'radio', options: ['show', 'hide'] }
        },
        value: {
            control: { type: 'text' }
        }
    },
    component: ToolTipComponent,
    decorators: [
        moduleMetadata({
            declarations: [ToolTipComponent, TypographyComponent]
        })
    ],

    parameters: {
        'in-dsm': {
            id: '612e03fa6f7be1641472b1f0',
            componentPath: '../tool-tip.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
}

export const defaultToolTip = (args) => ({
    component: ToolTipComponent,
    template: `<dsm-tooltip [position]="position" [value]="value" [toggle]="toggle"></dsm-tooltip>`,
    props: {
        ...args
    }
})

defaultToolTip.args = {
    position: 'top',
    value: 'Tooltip',
    toggle: 'show'
};