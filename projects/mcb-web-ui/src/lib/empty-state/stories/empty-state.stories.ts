import { CommonModule } from '@angular/common';
import { ButtonComponent } from './../../button/button.component';
import { TypographyComponent } from './../../typography/typography.component';
import { EmptyStateComponent } from './../empty-state.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export default {
    title: 'Empty State',
    argTypes: {
    },
    component: EmptyStateComponent,
    decorators: [
        moduleMetadata({
            imports: [CommonModule],
            declarations: [TypographyComponent, ButtonComponent],
            schemas: [CUSTOM_ELEMENTS_SCHEMA]
        })
    ],
    parameters: {
        'in-dsm': {
            id: '612dfef3fd1ca11652d9704e',
            componentPath: '../empty-state.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
};

export const defaultEmptyState = (args) => ({
    component: EmptyStateComponent,
    template: '<dsm-empty-state [title]="title" [description]="description" [state]="state" [showBackButton]="showBackButton" [action]="action"></dsm-empty-state>',
    props: {
        ...args
    }
});

defaultEmptyState.args = {
    title: 'Something went wrong!',
    description: "We are trying to fix the problem, it may take some time.",
    state: 'small',
    showBackButton: false,
    // errorImage: 'assets/images/empty_state.svg',
    action: {
        title: 'Back to Homepage',
        onClick: () => {
            console.log("Go To Home Clicked !!!")
        }
    }
};