import { GridComponent } from './../../grid/grid.component';
import { ButtonComponent } from './../../button/button.component';
import { DividerComponent } from './../../divider/divider.component';
import { InputComponent } from './../../input/input.component';
import { CardComponent } from './../../card/card.component';
import { CreditCardDetailsComponent } from './../credit-card-details.component';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
// import { BrowserModule } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

export default {
    title: 'Credit Card Details',
    component: CreditCardDetailsComponent,
    argTypes: {
    },
    decorators: [
        moduleMetadata({
            imports: [CommonModule],
            declarations: [CreditCardDetailsComponent, TypographyComponent, CardComponent, InputComponent, DividerComponent, ButtonComponent, GridComponent],
            schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA],
        })
    ],
    parameters: {
        'in-dsm': {
            id: '',
            componentPath: '../credit-card-details.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
};

export const defaultCreditDetailsLayout = (args: any) => ({
    component: CreditCardDetailsComponent,
    template: `<dsm-credit-card-details>
    </dsm-credit-card-details>`,
    props: {
        ...args,
    }
});

defaultCreditDetailsLayout.args = {
}


