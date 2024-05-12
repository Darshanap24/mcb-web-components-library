import { PHONE_CODES } from './../../constants/phoneCodes';
import { Component, Input, OnInit, Output, EventEmitter, OnChanges, ElementRef, ViewChild, SimpleChanges, HostListener, ChangeDetectorRef } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { InputBaseComponent } from '../input-base/input-base.component';
import { CURRENCY } from '../../constants/currencyCodes';
import { FLAGS } from '../../constants/flags'
type DropdownVariant = 'normal' | 'flag' | 'phone' | 'currency';

@Component({
  selector: 'dsm-select-with-input',
  templateUrl: './select-with-input.component.html',
  styleUrls: ['./select-with-input.component.scss']
})
export class SelectWithInputComponent extends InputBaseComponent implements OnInit, OnChanges {

  @Input() label: string;
  @Input() helpText: string;
  @Input() placeholder: string;
  @Input() disabled: boolean;
  @Input() readOnly: boolean;
  @Input() className: string;
  @Input() columnFixed: boolean;
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() options: DropdownItem[]
  @Input() variant: DropdownVariant = 'normal';
  @Input() control: FormControl;
  @Input() inputControl: FormControl;
  @Input() maxlength: number;
  @Input() inputPlaceholder: string;
  @Input() multiple: boolean;
  @Input() required: boolean;
  @Input() minlength: number;
  @Input() pattern: string;
  @Input() showCodes: boolean;
  @Input() customErrorMessage: string;
  @Output() change = new EventEmitter<any>();
  @Output() input = new EventEmitter<any>();
  @Output() keyUp = new EventEmitter<any>();
  @Output() keyDown = new EventEmitter<any>();
  @Output() focus = new EventEmitter<any>();
  @Output() blur = new EventEmitter<any>();
  showHideOptions: boolean = false;
  errorMessage: any = [];

  dropdownControl: FormControl
  constructor(private cdr: ChangeDetectorRef) {
    super()
  }
  ngOnChanges() {
    switch (this.variant) {
      case 'normal':
        this.options = this.options
        break;
      case 'flag':
        this.options = FLAGS
        break;
      case 'phone':
        this.options = PHONE_CODES
        break;
      case 'currency':
        this.options = CURRENCY
        break;
      default:
        this.options = this.options
        break;

    }
    this.errorMessage = []
    this.dropdownControl = new FormControl({}, [Validators.required])
  }

  ngOnInit() {
  }

  dropdownClicked() {
    var element = document.getElementById('dropdown-container')
    this.cdr.detectChanges()
    if (element) {
      element.addEventListener('focusout', () => {
        if (!this.dropdownControl.value || Object.keys(this.dropdownControl.value).length == 0) {
          this.dropdownControl.setErrors({ required: true })
          this.inputControl.markAsTouched()
          this.dropdownControl.markAsTouched()
          this.cdr.detectChanges()
        }
      })
      element.addEventListener('focusin', () => {
        this.cdr.detectChanges()
      })
    }
  }

  handleChange(event) {
    this.change.emit(event);
  }

  handleKeyUp(event) {
    this.keyUp.emit(event);
  }

  handleKeyDown(event) {
    this.keyDown.emit(event);
  }

  handleFocus(event) {
    this.showHideOptions = false
    this.cdr.detectChanges()
    this.focus.emit(event);
  }

  handleBlur(event) {
    this.blur.emit(event);
    this.errorMessage = []
    if (this.dropdownControl.invalid) {
      this.inputControl.setErrors({ invalid: true })
    }
    this.errorMessage = this.getErrors(this.inputControl, this.customErrorMessage)
    return event.preventDefault();
  }

  handleOnInput(event) {
    this.input.emit(event)
  }

  handleSelectBlur() {
    console.log("EVENT FIRED")
  }

  isInvalid() {
    if (this.inputControl.touched && (!this.inputControl.valid || !this.dropdownControl.valid)) {
      return true
    } else {
      return false
    }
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