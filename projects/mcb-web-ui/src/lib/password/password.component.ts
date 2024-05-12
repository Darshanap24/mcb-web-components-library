import { Component, Input, OnInit, ViewChild, ElementRef, OnChanges, Output, EventEmitter, HostListener } from '@angular/core';
import { AbstractControl, FormControl, FormsModule, Validators } from '@angular/forms';
import { InputBaseComponent } from '../input-base/input-base.component';


type IconPositions = 'start' | 'end';

@Component({
  selector: 'dsm-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.scss']
})
export class PasswordComponent extends InputBaseComponent implements OnInit {

  @Input() label = '';
  @Input() helpText = '';
  @Input() placeholder: string = "Type here";
  @Input() disabled = false;
  @Input() showInfoIcon: boolean;
  @Input() readOnly = false;
  @Input() className = '';
  @Input() maxlength: number;
  @Input() minlength: number;
  @Input() pattern: string;
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() control: FormControl;
  @Input() customErrorMessage: string;

  @Output() change = new EventEmitter<any>();
  @Output() keyUp = new EventEmitter<any>();
  @Output() keyDown = new EventEmitter<any>();
  @Output() focus = new EventEmitter<any>();
  @Output() blur = new EventEmitter<any>();
  @Output() input = new EventEmitter<any>();

  required = false;
  errorMessage: any = [];
  hide: boolean;

  constructor() {
    super()
    if (this.control) {
      const validator = this.control?.validator?.({} as AbstractControl);
      this.required = !!(validator?.required);
    }
  }

  ngOnInit() {
  }

  ngOnChanges() {
    this.errorMessage = []
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!(validator?.required);
  }

  handlePwdChange(event) {
    this.change.emit(event);
  }

  handlePwdKeyUp(event) {
    this.keyUp.emit(event);
  }

  handlePwdKeyDown(event) {
    this.keyDown.emit(event);
  }

  handlePwdFocus(event) {
    this.focus.emit(event);
  }

  handleOnInput(event) {
    this.input.emit(event)
  }

  handlePwdBlur(event) {
    this.blur.emit(event);
    this.errorMessage = this.getErrors(this.control, this.customErrorMessage)
  }

}
