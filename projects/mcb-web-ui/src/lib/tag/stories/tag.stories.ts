import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagComponent } from './../tag.component';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from "@storybook/angular";

export default {
    title: 'Tag',
    component: TagComponent,
    decorators: [
        moduleMetadata({
            imports: [CommonModule],
            declarations: [TagComponent, TypographyComponent],
			schemas: [CUSTOM_ELEMENTS_SCHEMA]
        })
    ],

    parameters: {
        'in-dsm': {
            id: '612e03c0fd1ca10c5ad97230',
            componentPath: '../tag.component'
        },
        docs: {
            source: {
                type: 'code',
            }
        }
    }
}

export const defaultTag = (args) => ({
    component: TagComponent,
    template: `<dsm-tag [text]="text" [isSelected]="isSelected"></dsm-tag>`,
    props: {
        ...args
    }
})

defaultTag.args = {
    text: "All (20)",
};


export const selectedTag = (args) => ({
    component: TagComponent,
    template: `<dsm-tag [text]="text" [isSelected]="isSelected"></dsm-tag>`,
    props: {
        ...args
    }
})

selectedTag.args = {
    text: "All (20)",
    isSelected: true
};