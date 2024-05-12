import { BadgeComponent } from './../../badge/badge.component';
import { CardComponent } from './../../card/card.component';
import { DividerComponent } from './../../divider/divider.component';
import { TypographyComponent } from './../../typography/typography.component';
import { AvatarsComponent } from './../../avatars/avatars.component';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { SideBarComponent } from '../side-bar.component';

export default {
  title: 'Side Bar',
  argTypes: {
    onClick: { action: 'clicked' },
    onMouseOver: { action: 'mouse over' },
    onMouseOut: { action: 'mouse out' }
  },
  component: SideBarComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        SideBarComponent,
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
      id: '612e01093ee29d05c7cb2bad',
      componentPath: '../side-bar.component'
    },
    docs: {
      source: {
        type: 'code'
      }
    }
  }
};

export const sideBar = args => ({
  component: SideBarComponent,
  template: `<div style="background: #f9f9f9; width: 100%; height: 100vh;"><dsm-side-bar [appName]="appName" [logo]="logo" [user]="user" [navigation]="navigation" 
    [identifier]="identifier" [showSearch]="showSearch" [showUserMenu]="showUserMenu" [showIcons]="showIcons"></dsm-side-bar>
    </div>`,
  props: {
    ...args
  }
});

sideBar.args = {
  appName: 'Application Name',
  user: {
    name: 'Name Surname',
    designation: 'Position',
    image: ['assets/images/avatar-image-32px-2x.png']
  },
  logo: 'assets/icons/logo-mcb-icon-default.svg',
  navigation: [
    {
      id: 1,
      groupId: 1,
      title: 'Nav link active',
      target: '#',
      active: false,
      hovered: false,
      collapsed: false,
      icon: 'assets/images/placeholder_icon.svg',
      activeIcon: 'assets/images/placeholder_icon_active.svg',
      children: [
        {
          id: 1,
          parentId: 1,
          title: 'Sub nav link first',
          target: '#',
          active: false,
          hovered: false,
          icon: 'assets/images/placeholder_icon.svg',
          activeIcon: 'assets/images/placeholder_icon_active.svg'
        },
        {
          id: 2,
          parentId: 1,
          title: 'Sub nav link middle active',
          target: '#',
          active: false,
          hovered: false,
          icon: 'assets/images/placeholder_icon.svg',
          activeIcon: 'assets/images/placeholder_icon_active.svg'
        },
        {
          id: 3,
          parentId: 1,
          title: 'Sub nav link last',
          target: '#',
          active: false,
          hovered: false,
          icon: 'assets/images/placeholder_icon.svg',
          activeIcon: 'assets/images/placeholder_icon_active.svg'
        }
      ]
    },
    {
      id: 2,
      groupId: 1,
      title: 'Nav link default',
      target: '#',
      active: false,
      hovered: false,
      collapsed: false,
      icon: 'assets/images/placeholder_icon.svg',
      activeIcon: 'assets/images/placeholder_icon_active.svg'
    },
    {
      id: 3,
      groupId: 1,
      title: 'Nav link hover',
      target: '#',
      active: false,
      hovered: false,
      collapsed: false,
      icon: 'assets/images/placeholder_icon.svg',
      activeIcon: 'assets/images/placeholder_icon_active.svg',
      children: [
        {
          id: 1,
          parentId: 3,
          title: 'Sub nav link first',
          target: '#',
          active: false,
          hovered: false,
          icon: 'assets/images/placeholder_icon.svg',
          activeIcon: 'assets/images/placeholder_icon_active.svg'
        },
        {
          id: 2,
          parentId: 3,
          title: 'Sub nav link middle active',
          target: '#',
          active: false,
          hovered: false,
          icon: 'assets/images/placeholder_icon.svg',
          activeIcon: 'assets/images/placeholder_icon_active.svg'
        },
        {
          id: 3,
          parentId: 3,
          title: 'Sub nav link last',
          target: '#',
          active: false,
          hovered: false,
          icon: 'assets/images/placeholder_icon.svg',
          activeIcon: 'assets/images/placeholder_icon_active.svg'
        }
      ]
    },
    {
      id: 4,
      groupId: 2,
      title: 'Nav link closed',
      target: '#',
      active: false,
      hovered: false,
      collapsed: false,
      icon: 'assets/images/placeholder_icon.svg',
      activeIcon: 'assets/images/placeholder_icon_active.svg'
    },
    {
      id: 5,
      groupId: 2,
      title: 'Nav link closed hover',
      target: '#',
      active: false,
      hovered: false,
      collapsed: false,
      icon: 'assets/images/placeholder_icon.svg',
      activeIcon: 'assets/images/placeholder_icon_active.svg'
    }
  ],
  type: 'top',
  identifier: 'id',
  showUserMenu: true,
  showIcons: true,
  showSearch: true
};
