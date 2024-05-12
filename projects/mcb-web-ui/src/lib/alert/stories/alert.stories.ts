import { ButtonComponent } from './../../button/button.component';
import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { AlertComponent } from '../alert.component';
import { TypographyComponent } from '../../typography/typography.component';

export default {
	title: 'Alert',
	component: AlertComponent,
	decorators: [
		moduleMetadata({
			imports: [CommonModule],
			declarations: [AlertComponent, ButtonComponent, TypographyComponent, TypographyComponent],
			schemas: [NO_ERRORS_SCHEMA],
		})
	],
	parameters: {
		'in-dsm': {
			id: '611a06f95670f2763ef8bc63',
			componentPath: '../alert.component'
		},
		docs: {
			source: {
				type: 'code',
			}
		}
	}
};

export const Info = (args: any) => ({
	component: AlertComponent,
	template: `<dsm-alert [variant]="variant" [title]="title" [showLink]="showLink" [link]="link" [description]="description"></dsm-alert>`,
	props: { ...args },
})
Info.args = {
	variant: 'info',
	title: 'Alert title',
	description: 'Alert description',
	link: '',
	showLink: true
};

export const Warning = (args: any) => ({
	component: AlertComponent,
	template: `<dsm-alert [variant]="variant" [title]="title" [showLink]="showLink" [link]="link" [description]="description"></dsm-alert>`,
	props: { ...args },
});
Warning.args = {
	title: 'Alert title',
	variant: 'warning',
	description: 'Alert description',
	link: '',
	showLink: true
};

export const Success = (args: any) => ({
	component: AlertComponent,
	template: `<dsm-alert [variant]="variant" [title]="title" [showLink]="showLink" [link]="link" [description]="description"></dsm-alert>`,
	props: { ...args },
});
Success.args = {
	title: 'Alert title',
	variant: 'success',
	description: 'Alert description',
	link: '',
	showLink: true
};

export const Danger = (args: any) => ({
	component: AlertComponent,
	template: `<dsm-alert [variant]="variant" [title]="title" [showLink]="showLink" [link]="link" [description]="description"></dsm-alert>`,
	props: { ...args },
});
Danger.args = {
	title: 'Alert title',
	variant: 'danger',
	description: 'Alert description',
	link: '',
	showLink: true
};
