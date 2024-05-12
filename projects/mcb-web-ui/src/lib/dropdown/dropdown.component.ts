import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  OnChanges,
  ElementRef,
  ViewChild,
  HostListener,
  ChangeDetectorRef,
  TemplateRef
} from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'dsm-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class DropdownComponent implements OnInit, OnChanges {
  @Input() label: string;
  @Input() placeholder: string;
  @Input() disabled: boolean;
  @Input() showInfoIcon: boolean;
  @Input() readOnly: boolean;
  @Input() className: string;
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() control: FormControl;
  @Input() Items: DropdownItem[];
  @Input() showIcons: boolean;
  @Input() multiple: boolean;
  @Input() name: string;

  @Output() onChange = new EventEmitter<any>();
  @Output() onSelectAll = new EventEmitter<any>();
  @Output() onClearAll = new EventEmitter<any>();
  @Output() dropdownState = new EventEmitter<any>();
  dropdownOptions: any;
  selectedDropdownOptions: any;
  @Input() allowSelectAll: boolean = false;
  @Input() allowClearAll: boolean = false;
  required: boolean;
  openDropdown: boolean;
  checkboxControl: FormControl;
  dropdownWidth: any;

  constructor(private cdr: ChangeDetectorRef) {
    this.selectedDropdownOptions = [];
    this.dropdownOptions = [];
    this.checkboxControl = new FormControl(false);
  }

  ngOnInit() {
    if (this.control) {
      const validator = this.control?.validator?.({} as AbstractControl);
      this.required = !!validator?.required;
    }
    this.openDropdown = false;
    this.dropdownState.emit(this.openDropdown);
  }

  ngOnChanges() {
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!validator?.required;

    this.selectedDropdownOptions = [];
    this.dropdownOptions = [];

    this.Items.forEach(option => {
      this.dropdownOptions.push(option);
      if (option.checked) {
        this.selectedDropdownOptions.push(option);
      }
    });

    if (
      !this.multiple &&
      this.control &&
      this.control.value &&
      this.control.value != null &&
      Object.keys(this.control.value) &&
      !this.control.value.length
    ) {
      this.selectOption(this.control.value);
    } else if (
      this.control &&
      this.control.value &&
      this.control.value != null &&
      this.control.value.length &&
      this.control.value.length > 0 &&
      this.multiple
    ) {
      this.control.value.forEach(element => {
        this.multiSelect(element);
      });
    }
  }

  handleDropdown() {
    this.openDropdown = !this.openDropdown;
    this.dropdownState.emit(this.openDropdown);
  }

  selectOption(item: any) {
    if (this.multiple) {
      return;
    }

    if (
      this.selectedDropdownOptions &&
      this.selectedDropdownOptions.length > 0 &&
      this.selectedDropdownOptions[0].checked == true
    ) {
      this.selectedDropdownOptions[0].checked = false;
    }
    item.checked = true;
    this.selectedDropdownOptions[0] = item;
    this.openDropdown = false;
    this.dropdownState.emit(this.openDropdown);
    this.control.setValue(this.selectedDropdownOptions);
    this.onChange.emit(this.selectedDropdownOptions);
  }

  multiSelect(option: any) {
    if (!option.checked) {
      option.checked = true;
      this.selectedDropdownOptions.push(option);
    } else {
      option.checked = false;
      const index = this.selectedDropdownOptions.findIndex(
        item => item.id === option.id
      );
      this.selectedDropdownOptions.splice(index, 1);
    }
    this.dropdownState.emit(this.openDropdown);
    this.control.setValue(this.selectedDropdownOptions);
    this.onChange.emit(this.selectedDropdownOptions);
  }

  isSelectedOption(optionId: any) {
    if (
      this.selectedDropdownOptions &&
      this.selectedDropdownOptions.length > 0
    ) {
      return this.selectedDropdownOptions.some(
        option => option.id === optionId
      );
    } else {
      return null;
    }
  }

  selectAll() {
    this.dropdownOptions = this.Items.map(option => ({
      ...option,
      checked: true
    }));
    this.selectedDropdownOptions = [...this.dropdownOptions];
    this.control.setValue(this.selectedDropdownOptions);
    this.onSelectAll.emit(this.selectedDropdownOptions);
  }

  clearAll() {
    this.dropdownOptions = this.Items.map(option => ({
      ...option,
      checked: false
    }));
    this.selectedDropdownOptions = [];
    this.control.reset();
    this.onClearAll.emit(this.selectedDropdownOptions);
  }

  getSelectedOptionsTitle() {
    let ele = document.getElementById('select-input');
    this.dropdownWidth = ele ? ele.offsetWidth.toString() + 'px' : '100%';

    if (
      this.selectedDropdownOptions &&
      this.selectedDropdownOptions.length == 0
    ) {
      return this.placeholder;
    } else if (!this.multiple) {
      return this.selectedDropdownOptions[0].title;
    } else {
      if (this.selectedDropdownOptions.length > 0) {
        return this.selectedDropdownOptions.map(op => op.title).join(', ');
      }
    }
  }

  identify(item: any) {
    return item.id;
  }

  getControl(option: any) {
    let formControl = new FormControl(option.checked);
    return formControl;
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    let ele = document.getElementById('select-input');
    this.dropdownWidth = ele ? ele.offsetWidth.toString() + 'px' : '100%';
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
