import { HostListener, Injectable } from '@angular/core';
import moment from 'moment';

@Injectable({ providedIn: 'root' })
export class DatepickerService {
  constructor() {}

  getFormattedDate(dateValue: moment.Moment | Date, format) {
    return moment(dateValue).format(format);
  }

  getDateObject(dateString: string) {
    let splitVal = dateString.replace(/(\d+[/])(\d+[/])/, '$2$1');
    return new Date(splitVal);
  }
}
