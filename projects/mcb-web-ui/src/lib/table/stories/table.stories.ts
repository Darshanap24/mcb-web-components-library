import { TableComponent } from './../table.component';
import { ButtonComponent } from './../../button/button.component';
import { GridComponent } from './../../grid/grid.component';
import { CommonModule } from '@angular/common';
import { TypographyComponent } from './../../typography/typography.component';
import { moduleMetadata } from '@storybook/angular';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Dimensions } from '../../../constants/viewPortsDimensions';

export default {
  title: 'Table',
  argTypes: {},
  component: TableComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule],
      declarations: [
        TypographyComponent,
        GridComponent,
        TableComponent,
        ButtonComponent
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    })
  ],
  parameters: {
    'in-dsm': {
      id: '63bbb3b49a25349e0d251bbd',
      componentPath: '../table.component'
    },
    docs: {
      source: {
        type: 'code'
      }
    },
    viewport: {
      viewports: Dimensions
    }
  }
};

export const Table = args => ({
  component: TableComponent,
  template: `
    <dsm-table  
    [tableHeaderList]="tableHeaderList"
    [tableRowList]="tableRowList"
    [tableVisibleColumnKeysList]="tableVisibleColumnKeysList"
></dsm-table>
    `,
  props: {
    ...args
  }
});

Table.args = {
  tableHeaderList: [
    'Business Key',
    'Customer Number',
    'Customer Name',
    'Customer Phone Number',
    'BU Name',
    'Initiator BU',
    ''
  ],
  tableVisibleColumnKeysList: [
    'businessKey',
    'customerNumber',
    'customerName',
    'customerPhoneNo',
    'buName',
    'buCode'
  ],
  tableRowList: [
    {
      businessKey: 'INS202208100575',
      customerNumber: '226754',
      customerName: 'SHORT.NAME226754',
      customerEmailId: null,
      customerPhoneNo: '4677745',
      mobileNo: null,
      title: 'MR',
      firstName: 'GIVEN NAMES226754',
      familyName: 'FAMILY NAME226754',
      streetAddress: 'STREET-ADDR',
      addressLine2: 'OFF BOUNDARY ROAD',
      addressLine3: null,
      townCountry: 'CUREPIPE',
      postCode: null,
      country: 'COUNTRY',
      countryCode: 'MU',
      despatchCode: 'MA',
      userId: null,
      userName: null,
      userDeptCode: null,
      buName: 'EBENE BU',
      buCode: '01RB0621',
      createdBy: 'ALLRAI',
      createdOn: '2023-01-10T14:15:30.000+0400',
      updatedBy: null,
      updatedOn: '2023-01-10',
      deleted: null,
      lockedBy: 'ALLRAI',
      dailyLimit: '25000',
      ibOptions: null,
      deliveryMode: null,
      status: null,
      completedBy: null,
      securityToken: 'HARD TOKEN',
      tokenDebitAccount: '000302923799',
      totalNoOfPages: 2
    },
    {
      businessKey: 'INS202208100515',
      customerNumber: '232312',
      customerName: 'SHORT.NAME232312',
      customerEmailId: null,
      customerPhoneNo: null,
      mobileNo: null,
      title: 'MR',
      firstName: 'GIVEN NAMES232312',
      familyName: 'FAMILY NAME232312',
      streetAddress: 'STREET-ADDR',
      addressLine2: null,
      addressLine3: null,
      townCountry: 'CUREPIPE',
      postCode: null,
      country: 'COUNTRY',
      countryCode: 'MU',
      despatchCode: 'MA',
      userId: null,
      userName: null,
      userDeptCode: null,
      buName: 'EBENE BU',
      buCode: '01RB0621',
      createdBy: 'ALLRAI',
      createdOn: '2023-01-05T10:18:28.000+0400',
      updatedBy: null,
      updatedOn: '2023-01-05',
      deleted: null,
      lockedBy: 'ALLRAI',
      dailyLimit: '10000',
      ibOptions: null,
      deliveryMode: null,
      status: 'COMPLETED',
      completedBy: 'ALLRAI',
      securityToken: 'HARD TOKEN',
      tokenDebitAccount: '000443119562',
      totalNoOfPages: 2
    },
    {
      businessKey: 'INS202208100519',
      customerNumber: '226754',
      customerName: 'SHORT.NAME226754',
      customerEmailId: null,
      customerPhoneNo: '4677745',
      mobileNo: null,
      title: 'MR',
      firstName: 'GIVEN NAMES226754',
      familyName: 'FAMILY NAME226754',
      streetAddress: 'STREET-ADDR',
      addressLine2: 'OFF BOUNDARY ROAD',
      addressLine3: null,
      townCountry: 'CUREPIPE',
      postCode: null,
      country: 'COUNTRY',
      countryCode: 'MU',
      despatchCode: 'MA',
      userId: null,
      userName: null,
      userDeptCode: null,
      buName: 'IT APPLI. SUPPORT & DEVELOPMENT',
      buCode: '01IT0201',
      createdBy: 'DHISHI',
      createdOn: '2023-01-05T15:05:58.000+0400',
      updatedBy: null,
      updatedOn: '2023-01-05',
      deleted: null,
      lockedBy: null,
      dailyLimit: '5000',
      ibOptions: 'ALL OPTIONS',
      deliveryMode: null,
      status: null,
      completedBy: null,
      securityToken: 'HARD TOKEN',
      tokenDebitAccount: '000448193655',
      totalNoOfPages: 2
    },
    {
      businessKey: 'INS202208100523',
      customerNumber: '226754',
      customerName: 'SHORT.NAME226754',
      customerEmailId: null,
      customerPhoneNo: '4677745',
      mobileNo: null,
      title: 'MR',
      firstName: 'GIVEN NAMES226754',
      familyName: 'FAMILY NAME226754',
      streetAddress: 'STREET-ADDR',
      addressLine2: 'OFF BOUNDARY ROAD',
      addressLine3: null,
      townCountry: 'CUREPIPE',
      postCode: null,
      country: 'COUNTRY',
      countryCode: 'MU',
      despatchCode: 'MA',
      userId: null,
      userName: null,
      userDeptCode: null,
      buName: 'EBENE BU',
      buCode: '01RB0621',
      createdBy: 'ALLRAI',
      createdOn: '2023-01-05T14:44:04.000+0400',
      updatedBy: null,
      updatedOn: '2023-01-05',
      deleted: null,
      lockedBy: null,
      dailyLimit: '5000',
      ibOptions: 'ALL OPTIONS',
      deliveryMode: null,
      status: null,
      completedBy: null,
      securityToken: 'HARD TOKEN',
      tokenDebitAccount: '000448193655',
      totalNoOfPages: 2
    }
  ]
};
