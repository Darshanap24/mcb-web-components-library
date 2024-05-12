import { ButtonComponent } from './../../button/button.component';
import { GridComponent } from './../../grid/grid.component';
import { SingleColumnLayoutComponent } from './../single-column-layout.component';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';
import { FormControl } from '@angular/forms';
import { RadioButtonComponent } from '../../radio-button/radio-button.component';
import { DropdownOverlayComponent } from '../../dropdown-overlay/dropdown-overlay.component';
import { DropdownComponent } from '../../dropdown/dropdown.component';
import { DropdownTriggerForDirective } from '../../dropdown-overlay/dropdown-trigger-for.directive';
import { InputComponent } from '../../input/input.component';
import { HeaderComponent } from '../../header/header.component';
import { CardComponent } from '../../card/card.component';
import { AvatarsComponent } from '../../avatars/avatars.component';
import { BadgeComponent } from '../../badge/badge.component';
import { DividerComponent } from '../../divider/divider.component';
import { FooterComponent } from '../../footer/footer.component';
import { Overlay } from '@angular/cdk/overlay';

export default {
  title: 'Single Column',
  argTypes: {
    title: {
      name: 'title',
      description: 'Used to specify Page Title',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    subtitle: {
      name: 'subtitle',
      description: 'Used to specify Page Subtitle',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    image: {
      name: 'image',
      description: 'Used to add cover image to the page',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    showCoverImage: {
      name: 'showCoverImage',
      description: 'Used to show/hide cover image of the page',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    backNavHandler: {
      name: 'backNavHandler',
      description: 'Used to show/hide back button',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    showHeader: {
      name: 'showHeader',
      description: 'Used to show/hide page header',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    showFooter: {
      name: 'showFooter',
      description: 'Used to show/hide page footer',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    secondaryButton: {
      name: 'secondaryButton',
      description: 'Used to show/hide secondary button',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    primaryButton: {
      name: 'primaryButton',
      description: 'Used to show/hide primary button',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    confirmButton: {
      name: 'confirmButton',
      description: 'Used to show/hide confirm button',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    disableButton: {
      name: 'disableButton',
      description: 'Used to disable button',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes'
      }
    },
    secondaryBtnLabel: {
      name: 'secondaryBtnLabel',
      description: 'Used to define secondary button text',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    primaryBtnLabel: {
      name: 'primaryBtnLabel',
      description: 'Used to define primary button text',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    confirmBtnLabel: {
      name: 'confirmBtnLabel',
      description: 'Used to define confirm button text',
      control: { type: 'string' },
      table: {
        category: 'Attributes'
      }
    },
    settings: {
      name: 'settings',
      description: 'Collection of attributes for setting header and footer',
      table: {
        category: 'Attributes'
      }
    },
    logo: {
      name: 'logo',
      description: 'Used to set logo for page header',
      control: { type: 'string' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    applicationName: {
      name: 'applicationName',
      description: 'Used to set application name for page header',
      control: { type: 'string' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showUserMenu: {
      name: 'showUserMenu',
      description: 'Used to show/hide user profile open state in page header',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showSearch: {
      name: 'showSearch',
      description: 'Used to show/hide search in page header',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    identifier: {
      name: 'identifier',
      description:
        'Used as an identifier for navigation menu items in page header',
      control: { type: 'string' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showBadge: {
      name: 'showBadge',
      description:
        'Used to show/hide badge on user avatar for notification counts in page header',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    showPosition: {
      name: 'showPosition',
      description: 'Used to show/hide position of user in user profile details',
      control: { type: 'boolean' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    navigation: {
      name: 'navigation',
      description: 'Used to specify menu items in page header',
      control: { type: 'array' },
      table: {
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    footerType: {
      name: 'footerType',
      description: 'Used to specify type of footer in page header',
      control: {
        type: 'select',
        options: ['default', 'copyrights', 'contact-details']
      },
      table: {
        type: '',
        category: 'Attributes',
        subcategory: 'settings'
      }
    },
    cancelClicked: {
      name: 'cancelClicked',
      description: 'Used to fire event when clicked on Cancel',
      control: { type: 'event' },
      table: {
        category: 'Event Emitter'
      }
    },
    confirmClicked: {
      name: 'confirmClicked',
      description: 'Used to fire event when clicked on Confirm',
      control: { type: 'event' },
      table: {
        category: 'Event Emitter'
      }
    },
    navigateBack: {
      name: 'navigateBack',
      description: 'Used to fire event when clicked on back button',
      control: { type: 'event' },
      table: {
        category: 'Event Emitter'
      }
    }
  },
  component: SingleColumnLayoutComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        TypographyComponent,
        GridComponent,
        RadioButtonComponent,
        SingleColumnLayoutComponent,
        ButtonComponent,
        DropdownOverlayComponent,
        DropdownComponent,
        DropdownTriggerForDirective,
        InputComponent,
        HeaderComponent,
        CardComponent,
        AvatarsComponent,
        BadgeComponent,
        DividerComponent,
        FooterComponent
      ],
      providers: [Overlay],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '637259cf035ac93456edd349',
      componentPath: '../single-column-layout.component'
    },
    docs: {
      source: {
        type: 'auto'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const SingleColumnLayoutWithSubheading2Buttons = args => ({
  component: SingleColumnLayoutComponent,
  template: `
  <dsm-single-column-layout 
  title="Subheading + two buttons" 
  [showCoverImage]="true" 
  [backNavHandler]="true" 
  subtitle="Subheading" 
  image="assets/images/settings_camera-settings.svg"
  [secondaryButton]="true" 
  [primaryButton]="true" 
  secondaryBtnLabel="Cancel"
  primaryBtnLabel="Continue"
  [settings]="settings"
  [showHeader]="true"
  [showFooter]="true"
  [disableButton]="false">
      <dsm-typography variant="body1" display="block">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent et magna non magna hendrerit gravida auctor at eros. Aenean dapibus rhoncus lacinia. </dsm-typography>
      <div style="margin-top:24px; margin-bottom:16px;">
      <div style="margin-bottom: 8px">
      <dsm-typography variant="body1" color="support" display="block">Radio button label</dsm-typography>
      </div>
      <dsm-radio-button [options]="options" name="exampleGroup" [control]="radioControl" [inline]="true"></dsm-radio-button>
      </div>
      <div style="margin-bottom:16px">
      <dsm-dropdown label="Select label" [fullWidth]="true" [Items]="dropdownItems" placeholder="Select" [control]="dropdownControl"></dsm-dropdown>
      </div>
      <dsm-input label="Input label" placeholder="Hint" [control]="inputControl"></dsm-input>
  </dsm-single-column-layout>
    `,
  props: {
    ...args,
    options: [
      {
        id: 1,
        title: 'Radio button label selected'
      },
      {
        id: 2,
        title: 'Radio button label default'
      }
    ],
    radioControl: new FormControl(''),
    dropdownItems: [
      {
        id: 1,
        title: 'Audi',
        icon: 'assets/images/placeholder_icon.svg',
        checked: false,
        name: 'audi'
      },
      {
        id: 2,
        title: 'Benz',
        icon: 'assets/images/placeholder_icon.svg',
        disabled: true,
        checked: false,
        name: 'benz'
      },
      {
        id: 3,
        title: 'BMW',
        icon: 'assets/images/placeholder_icon.svg',
        checked: false,
        name: 'bmw'
      },
      {
        id: 4,
        title: 'Hyundai',
        icon: 'assets/images/placeholder_icon.svg',
        checked: false,
        name: 'hyundai'
      },
      {
        id: 5,
        title: 'Mahindra',
        icon: 'assets/images/placeholder_icon.svg',
        checked: false,
        name: 'mahindra'
      },
      {
        id: 6,
        title: 'Suzuki',
        icon: 'assets/images/placeholder_icon.svg',
        checked: false,
        name: 'suzuki'
      }
    ],
    dropdownControl: new FormControl({}),
    inputControl: new FormControl('')
  }
});

SingleColumnLayoutWithSubheading2Buttons.args = {
  settings: {
    logo: 'assets/icons/logo-mcb-icon-default.svg',
    applicationName: 'Single Column',
    showUserMenu: false,
    showSearch: false,
    identifier: 'id',
    showBadge: false,
    navigation: [],
    footerType: 'copyrights',
    showPosition: false
  }
};
