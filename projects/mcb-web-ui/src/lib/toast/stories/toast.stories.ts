// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonComponent } from './../../button/button.component';
import { TypographyComponent } from '../../typography/typography.component';
import { moduleMetadata } from "@storybook/angular";
import { ToastComponent } from "../toast.component";
import { CommonModule } from '@angular/common';

export default {
    title: 'Toast',
    component: ToastComponent,
    argTypes: {
        status: { control: 'radio', options: ['info', 'warning', 'success', 'danger'] },
    },
    decorators: [
        moduleMetadata({
            imports: [CommonModule],
            declarations: [ToastComponent, TypographyComponent, ButtonComponent],
        })
    ],

    parameters: {
        'in-dsm': {
            id: '612e03d98491b337874b7e49',
            componentPath: '../toast.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
}

export const defaultToast = (args) => ({
    component: ToastComponent,
    template: `
    <dsm-toast [status]="status" [showIcon]="showIcon" [message]="message" [showToast]="showToast" [position]="position" (dismiss)="dismiss"></dsm-toast>
    `,
    props: {
        ...args,
        content: 'Click me',
    }
})
defaultToast.args = {
    status: 'info',
    showIcon: true,
    message: 'Alert comes here in one line Only!',
    showToast: true,
    position: 'bottomLeft'
};
