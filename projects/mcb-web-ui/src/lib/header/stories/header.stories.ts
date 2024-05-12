import { BadgeComponent } from './../../badge/badge.component';
import { CardComponent } from './../../card/card.component';
import { DividerComponent } from './../../divider/divider.component';
import { TypographyComponent } from './../../typography/typography.component';
import { AvatarsComponent } from './../../avatars/avatars.component';
import { moduleMetadata } from '@storybook/angular';
import { HeaderComponent } from '../header.component';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

export default {
  title: 'Header',
  argTypes: {
    appName: {
      name: 'appName',
      description: 'Used to add application name',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    user: {
      name: 'user',
      description: 'Used to add user information',
      control: { type: 'object' },
      table: {
        category: 'Attributes'
      }
    },
    logo: {
      name: 'logo',
      description: 'Used to add logo',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    navigation: {
      name: 'navigation',
      description: 'Used to add list of navigation menu items',
      control: { type: 'object' },
      table: {
        category: 'Attributes'
      }
    },
    identifier: {
      name: 'identifier',
      description: 'Used set unique identifier for the navigation items',
      control: { type: 'text' },
      table: {
        category: 'Attributes'
      }
    },
    showUserMenu: {
      name: 'showUserMenu',
      description: 'Used to show/hide user profile block',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    showBadge: {
      name: 'showBadge',
      description: 'Used to show/hide notification count badge on user profile',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    showPosition: {
      name: 'showPosition',
      description:
        'Used to show/hide position of user from the profile section',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    showSearch: {
      name: 'showSearch',
      description: 'Used to show/hide global search bar on the header',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    }
  },
  component: HeaderComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        HeaderComponent,
        AvatarsComponent,
        TypographyComponent,
        DividerComponent,
        CardComponent,
        BadgeComponent
      ],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],

  parameters: {
    'in-dsm': {
      id: '612e010c18453231ff7eb7e5',
      componentPath: '../header.component'
    },
    docs: {
      description: {
        component:
          'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima, quod, expedita nobis ad tenetur nisi assumenda totam ipsum nam voluptatum id suscipit voluptates delectus debitis voluptate iste facilis animi aperiam!'
      },
      source: {
        type: 'auto'
      }
    }
  }
};

export const defaultHeader = args => ({
  component: HeaderComponent,
  template: `<div style="position:'relative'"><dsm-header [showBadge]="true" appName="Application Name" 
    logo="assets/icons/logo-mcb-icon-default.svg" [user]="user" [navigation]="navigation" 
    identifier="id" [showUserMenu]="true" [showPosition]="true" [showSearch]="true"></dsm-header></div>`,
  props: {
    ...args,
    user: {
      name: 'Name Surname',
      designation: 'Position',
      image: ['assets/images/avatar-image-32px-2x.png']
    },
    navigation: [
      {
        id: 1,
        title: 'Products',
        target: '#',
        onClick: title => console.log(title),
        onMouseOver: title => console.log(title),
        onMouseOut: title => console.log(title),
        active: true
      },
      {
        id: 2,
        title: 'Apply Online',
        target: '#',
        onClick: title => console.log(title),
        onMouseOver: title => console.log(title),
        onMouseOut: title => console.log(title),
        active: false
      },
      {
        id: 3,
        title: 'Payments',
        target: '#',
        onClick: title => console.log(title),
        onMouseOver: title => console.log(title),
        onMouseOut: title => console.log(title),
        active: false
      },
      {
        id: 4,
        title: 'Loans',
        target: '#',
        onClick: title => console.log(title),
        onMouseOver: title => console.log(title),
        onMouseOut: title => console.log(title),
        active: false
      },
      {
        id: 5,
        title: 'Get in touch',
        target: '#',
        onClick: title => console.log(title),
        onMouseOver: title => console.log(title),
        onMouseOut: title => console.log(title),
        active: false
      }
    ]
  }
});
