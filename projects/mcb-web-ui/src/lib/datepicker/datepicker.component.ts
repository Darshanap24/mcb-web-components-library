import {
  Component,
  Input,
  OnInit,
  OnChanges,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  HostListener
} from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
// import {range} from 'lodash';
import * as _ from 'lodash';
import moment from 'moment';
import { DatepickerService } from './datepicker.service';

export interface CalendarDate {
  mDate: moment.Moment;
  selected?: boolean;
  today?: boolean;
}

const StandardFormat: string = 'MM/DD/YYYY';
const LocalFormat: string = 'DD/MM/YYYY';
const MonthFormat: string = 'MMMM';
const YearFormat: string = 'YYYY';
const DateFormat: string = 'D';
const DisplayDate: string = 'DD/MM/YYYY';

@Component({
  selector: 'dsm-datepicker',
  templateUrl: './datepicker.component.html',
  styleUrls: ['./datepicker.component.scss']
})
export class DatepickerComponent implements OnInit, OnChanges {
  @Input() label = '';
  @Input() helpText = '';
  @Input() placeholder: string = 'Type here';
  @Input() disabled = false;
  @Input() showInfoIcon: boolean;
  @Input() readOnly = false;
  @Input() className = '';
  @Input() value: string;
  @Input() id: string = 'date-input';
  @Input() name: string = 'date-input';
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() control: FormControl;
  required = false;
  errorMessage: any[];

  @Output() change = new EventEmitter<any>();
  @Output() keyUp = new EventEmitter<any>();
  @Output() keyDown = new EventEmitter<any>();
  @Output() focus = new EventEmitter<any>();
  @Output() blur = new EventEmitter<any>();
  @Output() iconClick = new EventEmitter<any>();

  @Input() currentSelectedDate: any;
  public todaysDate: moment.Moment;
  public namesOfDays: any[];
  public weeks: CalendarDate[];

  public dateSelected: any[];

  @Input() multiselect: boolean;
  @Input() showCalendar: boolean;
  @Output() getDatesSelected = new EventEmitter<any>();

  constructor(public datepickerService: DatepickerService) {
    this.errorMessage = [];
    this.namesOfDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    this.weeks = [];
    this.dateSelected = [];
  }

  ngOnInit() {}

  dateInputChange(event) {
    this.change.emit(event);

    this.control.setValue(event.target.value);
    if (this.multiselect == true) {
      if (this.control.value.includes('-')) {
        let dates = this.control.value.split('-');
        this.validateDateHelper(dates[0]);
        this.validateDateHelper(dates[1]);
      } else {
        this.validateDateHelper(this.control.value);
      }
    } else {
      this.validateDateHelper(this.control.value);
    }

    this.errorMessage = [];

    if (this.control.invalid && this.control.errors.invalidDate == true) {
      this.errorMessage.push('Invalid Date!');
    }

    if (this.control.invalid && this.control.errors.required == true) {
      this.errorMessage.push('Please Enter Date!');
    }
  }

  dateInputKeyUp(event) {
    this.keyUp.emit(event);
  }

  dateInputKeyDown(event) {
    this.keyDown.emit(event);
  }

  dateInputFocus(event) {
    this.focus.emit(event);
  }

  dateInputBlur(event) {
    this.showCalendar = false;
    this.blur.emit(event);
    return event.preventDefault();
  }

  dateInputIconClick() {
    this.iconClick.emit();
    this.inputElem.nativeElement.focus();
  }

  ngOnChanges() {
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!validator?.required;

    this.todaysDate = moment();

    this.currentSelectedDate = this.currentSelectedDate
      ? this.currentSelectedDate
      : this.todaysDate;

    if (this.currentSelectedDate) {
      this.dateSelected[0] = this.datepickerService.getFormattedDate(
        this.currentSelectedDate,
        LocalFormat
      );
      //  If user has passed current date

      let index = this.dateSelected.findIndex(
        i =>
          i ==
          this.datepickerService.getFormattedDate(
            this.currentSelectedDate,
            LocalFormat
          )
      );
      // If current date is found in selected dates
      if (index == -1) {
        if (this.multiselect == false) {
          this.dateSelected = [];
          this.dateSelected.push(
            this.datepickerService.getFormattedDate(
              this.currentSelectedDate,
              LocalFormat
            )
          );
        } else {
          this.dateSelected.push(
            this.datepickerService.getFormattedDate(
              this.currentSelectedDate,
              LocalFormat
            )
          );
        }
      }
    }

    this.generateCalendar();
  }

  public getDate(day) {
    return this.datepickerService.getFormattedDate(day.mDate, DateFormat);
  }

  public getMonthLabel() {
    if (this.currentSelectedDate) {
      return (
        this.datepickerService
          .getFormattedDate(this.currentSelectedDate, MonthFormat)
          .toUpperCase() +
        ' ' +
        this.datepickerService.getFormattedDate(
          this.currentSelectedDate,
          YearFormat
        )
      );
    }

    // If current date is not found
    else {
      this.currentSelectedDate = moment();
      return (
        this.datepickerService
          .getFormattedDate(this.currentSelectedDate, MonthFormat)
          .toUpperCase() +
        ' ' +
        this.datepickerService.getFormattedDate(
          this.currentSelectedDate,
          YearFormat
        )
      );
    }
  }

  validateDateHelper(value: any) {
    if (value != '') {
      const dtDay = value.slice(0, 2);
      const dtMonth = value.slice(3, 5);
      const dtYear = value.slice(6, 10);

      if (dtMonth < 1 || dtMonth > 12) {
        this.control.setErrors({ invalidDate: true });
      } else if (dtDay < 1 || dtDay > 31) {
        this.control.setErrors({ invalidDate: true });
      } else if (
        (dtMonth == 4 || dtMonth == 6 || dtMonth == 9 || dtMonth == 11) &&
        dtDay == 31
      ) {
        this.control.setErrors({ invalidDate: true });
      } else if (dtMonth == 2) {
        const isleap =
          dtYear % 4 == 0 && (dtYear % 100 != 0 || dtYear % 400 == 0);
        if (dtDay > 29 || (dtDay == 29 && !isleap)) {
          this.control.setErrors({ invalidDate: true });
        }
      } else if (dtYear > 2999) {
        this.control.setErrors({ invalidDate: true });
      } else {
        this.control.setErrors(null);
      }
    }
  }

  private generateCalendar() {
    const dates = this.fillDates(this.currentSelectedDate);
    const weeks = [];
    while (dates.length > 0) {
      weeks.push(dates.splice(0, 7));
    }

    setTimeout(() => {
      this.weeks = weeks;
    }, 0);

    setTimeout(() => {
      if (this.multiselect == true) {
        if (this.dateSelected.length > 1) {
          let node = document.querySelectorAll('.selected');
          let first_element = node[0];
          let last_element = node[node.length - 1];

          if (
            first_element &&
            !first_element.classList.value.includes('disabled')
          ) {
            first_element.classList.add('selected', 'left-circle');
          }

          if (
            last_element &&
            !last_element.classList.value.includes('disabled')
          ) {
            last_element.classList.add('selected', 'right-circle');
          }

          node.forEach((element: any) => {
            // element.classList.remove('selected')
            if (!element.classList.value.includes('disabled'))
              element.classList.add('dates-range');
            else element.classList.remove('selected');
          });
        }
      }
    }, 0);
  }

  private fillDates(currentMoment: moment.Moment) {
    const firstOfMonth =
      moment(currentMoment)
        .startOf('month')
        .day() - 1;
    const lastOfMonth =
      moment(currentMoment)
        .endOf('month')
        .day() - 1;

    const firstDayOfGrid = moment(currentMoment)
      .startOf('month')
      .subtract(firstOfMonth, 'days');
    const lastDayOfGrid = moment(currentMoment)
      .endOf('month')
      .subtract(lastOfMonth, 'days')
      .add(7, 'days');

    const startCalendar = firstDayOfGrid.date();

    let group = _.range(
      startCalendar,
      startCalendar + lastDayOfGrid.diff(firstDayOfGrid, 'days')
    ).map(date => {
      const newDate = moment(firstDayOfGrid).date(date);
      let obj = {
        today: this.isToday(newDate),
        selected: this.isSelected(newDate),
        mDate: newDate
      };

      // If date is selected one
      if (obj.selected == true) {
        // If multiselect is on
        if (this.multiselect == true) {
          let dates = this.dateSelected;
          dates.push(
            this.datepickerService.getFormattedDate(obj.mDate, LocalFormat)
          );
          this.dateSelected = _.uniq(dates);
        }

        // If only single select available
        else {
          this.dateSelected = [];
          this.dateSelected.push(
            this.datepickerService.getFormattedDate(obj.mDate, LocalFormat)
          );
        }
      }

      return obj;
    });
    return group;
  }

  public prevMonth() {
    this.currentSelectedDate = moment(this.currentSelectedDate).subtract(
      1,
      'months'
    );
    this.generateCalendar();
  }

  public nextMonth() {
    this.currentSelectedDate = moment(this.currentSelectedDate).add(
      1,
      'months'
    );
    this.generateCalendar();
  }

  public isDisabledMonth(currentSelectedDate): boolean {
    const today = moment();
    return moment(currentSelectedDate).isBefore(today, 'months');
  }

  private isToday(date: moment.Moment): boolean {
    return moment().isSame(moment(date), 'day');
  }

  private isSelected(date: moment.Moment): boolean {
    if (this.multiselect) {
      let index = this.dateSelected.findIndex(
        i => i === this.datepickerService.getFormattedDate(date, LocalFormat)
      );
      return index != -1 ? true : false;
    } else {
      return (
        this.dateSelected &&
        this.dateSelected[0] ===
          this.datepickerService.getFormattedDate(date, LocalFormat)
      );
    }
  }

  public isSelectedMonth(date: moment.Moment): boolean {
    const today = moment();
    return (
      moment(date).isSame(this.currentSelectedDate, 'month') &&
      (moment(date).isSameOrBefore(today) || moment(date).isSameOrAfter(today))
    );
  }

  openCalendar() {
    this.showCalendar = !this.showCalendar;
    if (this.showCalendar == true) {
      if (this.control.valid && this.control.value != '') {
        if (!this.multiselect) {
          this.dateSelected = [];
          this.dateSelected.push(this.control.value);
          this.currentSelectedDate = this.datepickerService.getDateObject(
            this.control.value
          );
        } else {
          if (this.control.value.includes('-')) {
            let dates = this.control.value.split('-');
            this.dateSelected = this.getDateInRange(
              this.datepickerService.getDateObject(dates[0]),
              this.datepickerService.getDateObject(dates[1])
            );
            this.currentSelectedDate = this.datepickerService.getDateObject(
              dates[0]
            );
          } else {
            this.currentSelectedDate = this.datepickerService.getDateObject(
              this.control.value
            );
            this.dateSelected = [];
            this.dateSelected.push(this.control.value);
          }
        }
      }
      this.generateCalendar();
    }
  }

  dateClick(date) {
    let formattedDate = this.datepickerService.getDateObject(
      this.dateSelected[0]
    );

    let previousDate = moment(formattedDate);

    let index = this.dateSelected.findIndex(
      i => i == this.datepickerService.getFormattedDate(date.mDate, LocalFormat)
    );
    if (index == -1) {
      // multiSelect date is true

      if (
        this.multiselect == true &&
        this.dateSelected &&
        this.dateSelected.length > 0
      ) {
        if (date.mDate > previousDate) {
          let prevDate = this.datepickerService.getFormattedDate(
            previousDate,
            StandardFormat
          );
          let nextDate = this.datepickerService.getFormattedDate(
            date.mDate,
            StandardFormat
          );

          let start = new Date(prevDate);
          let end = new Date(nextDate);
          this.dateSelected = this.getDateInRange(start, end);
        } else {
          this.dateSelected = [];
          this.dateSelected.push(
            this.datepickerService.getFormattedDate(date.mDate, LocalFormat)
          );
        }
      }

      // If only single select date is available
      else {
        this.dateSelected = [];
        this.dateSelected.push(
          this.datepickerService.getFormattedDate(date.mDate, LocalFormat)
        );
        this.showCalendar = false;
      }
    } else {
      this.dateSelected = [];
      this.dateSelected.push(
        this.datepickerService.getFormattedDate(date.mDate, LocalFormat)
      );
      this.showCalendar = false;
    }
    this.setDateInput();
    this.getDatesSelected.emit(this.dateSelected);
  }

  setDateInput() {
    if (this.dateSelected && this.dateSelected.length > 0) {
      if (this.dateSelected.length === 1) {
        this.value = '';
      }
      let startDate = '';
      let endDate = '';
      this.dateSelected.forEach((element, index) => {
        if (element) {
          var originalFormat = this.datepickerService.getDateObject(element);
          if (this.dateSelected.length > 1) {
            if (index == 0) {
              startDate = this.datepickerService.getFormattedDate(
                originalFormat,
                DisplayDate
              );
            }

            if (index == this.dateSelected.length - 1) {
              endDate = this.datepickerService.getFormattedDate(
                originalFormat,
                DisplayDate
              );
            }
            this.value = `${startDate}-${endDate}`;
            this.control.setValue(this.value);
            this.control.setErrors(null);
            this.errorMessage = [];
            this.currentSelectedDate = this.datepickerService.getDateObject(
              startDate
            );
          } else {
            this.value = this.datepickerService.getFormattedDate(
              originalFormat,
              DisplayDate
            );
            this.control.setValue(this.value);
            this.control.setErrors(null);
            this.errorMessage = [];
            this.currentSelectedDate = new Date(originalFormat);
          }
        }
      });
    }
    this.generateCalendar();
  }

  getDateInRange(startDate, endDate) {
    let dateRange = [];

    while (startDate <= endDate) {
      dateRange.push(
        this.datepickerService.getFormattedDate(startDate, LocalFormat)
      );
      var newDate = startDate.setDate(startDate.getDate() + 1);
      startDate = new Date(newDate);
    }

    return dateRange;
  }
}
