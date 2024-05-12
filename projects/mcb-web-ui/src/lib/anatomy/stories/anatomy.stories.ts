import { CardComponent } from './../../card/card.component';
import { GridComponent } from './../../grid/grid.component';
import { BadgeComponent } from './../../badge/badge.component';
import { AvatarsComponent } from './../../avatars/avatars.component';
import { TypographyComponent } from './../../typography/typography.component';
import { FooterComponent } from './../../footer/footer.component';
import { HeaderComponent } from './../../header/header.component';
import { AnatomyComponent } from './../anatomy.component';
import { moduleMetadata, Story } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { DividerComponent } from '../../divider/divider.component';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Anatomy',
  component: AnatomyComponent,
  argTypes: {
    settings: {
      label: 'settings',
      description:
        'Used to create a collection of attributes for setting header and footer',
      control: { type: 'object' },
      table: {
        category: 'Attributes'
      }
    },
    appName: {
      name: 'appName',
      description: 'Used to add application name',
      control: { type: 'text' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    user: {
      name: 'user',
      description: 'Used to add user information',
      control: { type: 'object' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    logo: {
      name: 'logo',
      description: 'Used to add logo',
      control: { type: 'text' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    navigation: {
      name: 'navigation',
      description: 'Used to add list of navigation menu items',
      control: { type: 'object' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    identifier: {
      name: 'identifier',
      description: 'Used set unique identifier for the navigation items',
      control: { type: 'text' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showUserMenu: {
      name: 'showUserMenu',
      description: 'Used to show/hide user profile block',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showBadge: {
      name: 'showBadge',
      description: 'Used to show/hide notification count badge on user profile',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showPosition: {
      name: 'showPosition',
      description:
        'Used to show/hide position of user from the profile section',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showSearch: {
      name: 'showSearch',
      description: 'Used to show/hide global search bar on the header',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    }
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        AnatomyComponent,
        CardComponent,
        HeaderComponent,
        FooterComponent,
        TypographyComponent,
        AvatarsComponent,
        BadgeComponent,
        GridComponent,
        DividerComponent
      ],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '',
      componentPath: '../anatomy.component'
    },
    docs: {
      description: {
        component: ''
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

export const Anatomy = (args: any) => ({
  component: AnatomyComponent,
  template: `<dsm-anatomy [settings]="settings" (activeMenu)="activeMenu">
                <div style=' margin-top:56px'>
                <dsm-typography variant="hero" color="black" display="block">The heading goes here</dsm-typography>
                <dsm-typography variant="subtitle" color="support" display="block">The sub-heading goes here</dsm-typography>
                </div>
            </dsm-anatomy>`,
  props: {
    ...args
  }
});

Anatomy.args = {
  settings: {
    logo: 'assets/icons/logo_filled.svg',
    applicationName: 'Application Name',
    user: {
      name: 'test user',
      designation: 'designation',
      image: ['assets/images/avatar-image-32px-2x.png']
    },
    navigation: [
      {
        id: 1,
        title: 'Products',
        target: '#',
        active: true
      },
      {
        id: 2,
        title: 'Apply Online',
        target: '#',
        active: false
      },
      {
        id: 3,
        title: 'Payments',
        target: '#',
        active: false
      },
      {
        id: 4,
        title: 'Loans',
        target: '#',
        active: false
      },
      {
        id: 5,
        title: 'Get in touch',
        target: '#',
        active: false
      }
    ],
    showSearch: true,
    showCalendar: true,
    showNotification: true,
    showUserMenu: true
  }
};
