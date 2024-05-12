import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  OnChanges,
  ElementRef,
  ViewChild,
  ChangeDetectorRef,
  HostListener
} from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { CURRENCY } from '../../constants/currencyCodes';
import { FLAGS } from '../../constants/flags';
import { PHONE_CODES } from '../../constants/phoneCodes';
import { InputBaseComponent } from '../input-base/input-base.component';
type DropdownVariant = 'flag' | 'phone' | 'currency';

@Component({
  selector: 'dsm-flag-select',
  templateUrl: './flag-select.component.html',
  styleUrls: ['./flag-select.component.scss']
})
export class FlagSelectComponent implements OnInit, OnChanges {
  @Input() label: string;
  @Input() placeholder: string;
  @Input() disabled: boolean;
  @Input() readOnly: boolean;
  @Input() columnFixed: boolean;
  @Input() className: string;
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() control: FormControl;
  @Input() Items: DropdownItem[];
  @Input() variant: DropdownVariant = 'flag';
  @Input() withInput: boolean = false;
  @Input() showCodes: boolean = false;

  @Output() onChange = new EventEmitter<any>();
  @Output() onSelectAll = new EventEmitter<any>();
  @Output() onClearAll = new EventEmitter<any>();
  dropdownValues: any;
  selectedDropdownOption: any;
  required: boolean;
  @Input() showOptionList: boolean;
  errorMessage: any;

  constructor(private cdr: ChangeDetectorRef) {
    this.selectedDropdownOption = {};
    this.dropdownValues = [];
    this.errorMessage = [];
  }

  ngOnInit() {
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!validator?.required;
    // this.showOptionList = false;
  }

  ngOnChanges() {
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!validator?.required;

    this.selectedDropdownOption = {};
    this.dropdownValues = [];

    // Assign options as per variant
    if (this.variant == 'flag') {
      this.Items = FLAGS;
      this.Items[0].checked = true;
      this.control.setValue(this.Items[0]);
    } else if (this.variant == 'currency') {
      this.Items = CURRENCY;
      this.showCodes = true;
      this.Items[0].checked = true;
      this.control.setValue(this.Items[0]);
    } else if (this.variant == 'phone') {
      this.Items = PHONE_CODES;
      this.showCodes = true;
      this.Items[0].checked = true;
      this.control.setValue(this.Items[0]);
    } else {
      this.showCodes = false;
    }

    this.Items.forEach(option => {
      this.dropdownValues.push(option);
      if (option.checked) {
        this.selectedDropdownOption = option;
      }
    });

    // If control is set
    if (
      this.control &&
      this.control.value &&
      this.control.value != null && Object.keys(this.control.value).length != 0
    ) {
      this.selectOption(this.control.value);
    }
    this.getSelectedOptionsTitle();
  }

  handleDropdown() {
    if (!this.columnFixed) {
      this.showOptionList = !this.showOptionList;

      // if (this.showOptionList == true) {
      //   var optsElement = document.getElementById('dropdown')

      // optsElement.addEventListener('focusout', () => {
      //   if ((!this.control.value || Object.keys(this.control.value).length == 0) && this.required) {
      //     this.control.setErrors({ required: true })
      //   }
      //   this.cdr.detectChanges()

      // })
      // }
    }
  }

  // @HostListener('click', ['$event'])
  // dropdownFocusInOut() {
  //   var optsElement = document.getElementById('dropdown')
  // console.log("HELLOOOO", optsElement)

  // optsElement.addEventListener('focusout', () => {
  //   console.log("FOCUSSED OUT")
  //   // this.showOptionList = !this.showOptionList
  //   if ((!this.control.value || Object.keys(this.control.value).length == 0) && this.required) {
  //     this.control.setErrors({ required: true })
  //   }
  //   this.cdr.detectChanges()

  // })

  // }

  selectOption(item: any) {
    item.checked = true;
    this.selectedDropdownOption = item;
    this.control.setValue(this.selectedDropdownOption);
    this.onChange.emit(this.selectedDropdownOption);
    this.showOptionList = false;
  }

  isSelectedOption(optionId: any) {
    if (
      this.selectedDropdownOption &&
      Object.keys(this.selectedDropdownOption).length != 0
    ) {
      return this.selectedDropdownOption.id === optionId;
    } else {
      return null;
    }
  }

  getSelectedOptionsTitle() {
    if (
      this.selectedDropdownOption &&
      Object.keys(this.selectedDropdownOption).length == 0
    ) {
      return this.withInput ? '' : this.placeholder;
    } else {
      if (this.withInput) {
        if (
          this.selectedDropdownOption &&
          Object.keys(this.selectedDropdownOption).length == 0
        ) {
          return this.placeholder;
        } else {
          if (!this.selectedDropdownOption.icon) {
            return this.selectedDropdownOption?.code;
          } else {
            return;
          }
        }
      } else {
        return this.selectedDropdownOption.title;
      }
    }
  }

  identify(item: any) {
    return item.id;
  }
}

interface DropdownItem {
  id: string | number;
  title?: string;
  icon?: string;
  disabled?: boolean;
  checked?: boolean;
  code?: string;
}
