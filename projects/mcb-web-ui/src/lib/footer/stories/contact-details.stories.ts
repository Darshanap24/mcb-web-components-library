import { GridComponent } from './../../grid/grid.component';
import { CommonModule } from '@angular/common';

import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { Dimensions } from '../../../constants/viewPortsDimensions';
import { TypographyComponent } from '../../typography/typography.component';
import { FooterComponent } from '../footer.component';

export default {
  title: 'Contact Details Footer',
  component: FooterComponent,
  argsTypes: {
    variant: {
      name: 'variant',
      description: 'Used to specify variant of footer',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    socialMediaLinks: {
      name: 'socialMediaLinks',
      description: 'Used to specify list of social media links in footer',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [TypographyComponent, GridComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '63f8c8d870516c7d77254106',
      componentPath: '../footer.component'
    },
    docs: {
      description: {
        component:
          'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima, quod, expedita nobis ad tenetur nisi assumenda totam ipsum nam voluptatum id suscipit voluptates delectus debitis voluptate iste facilis animi aperiam!'
      },
      source: {
        type: 'auto'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

const social_media_links = [
  {
    label: 'Linkedin',
    link: '#'
  },
  {
    label: 'Facebook',
    link: '#'
  },
  {
    label: 'Twitter',
    link: '#'
  }
];

export const ContactDetails = args => ({
  component: FooterComponent,
  template: `<dsm-footer variant="contact-details" [socialMediaLinks]="socialMediaLinks"></dsm-footer>`,
  props: {
    ...args
  }
});
ContactDetails.args = {
  socialMediaLinks: social_media_links
};
