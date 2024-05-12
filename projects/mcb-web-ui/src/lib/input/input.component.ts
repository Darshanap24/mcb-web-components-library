import { Component, Input, OnInit, ViewChild, ElementRef, OnChanges, Output, EventEmitter, HostListener } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { InputBaseComponent } from '../input-base/input-base.component';

type IconPositions = 'start' | 'end';

@Component({
  selector: 'dsm-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent extends InputBaseComponent implements OnInit, OnChanges {
  @Input() label = '';
  @Input() helpText = '';
  @Input() placeholder: string = "Type here";
  @Input() disabled = false;
  @Input() showInfoIcon: boolean;
  @Input() readOnly = false;
  @Input() className = '';
  @Input() iconUrl: string;
  @Input() maxlength: number;
  @Input() minlength: number;
  @Input() pattern: string;
  @Input() position: IconPositions;
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() control: FormControl;
  @Input() customErrorMessage: string;

  @Output() change = new EventEmitter<any>();
  @Output() keyUp = new EventEmitter<any>();
  @Output() keyDown = new EventEmitter<any>();
  @Output() focus = new EventEmitter<any>();
  @Output() blur = new EventEmitter<any>();
  @Output() input = new EventEmitter<any>();
  @Output() iconClick = new EventEmitter<any>();
  required = false;
  errorMessage: any = [];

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
    this.focus.emit(event);
  }

  handleBlur(event) {
    this.errorMessage = this.getErrors(this.control, this.customErrorMessage)
    this.blur.emit(event);
  }

  handleOnInput(event) {
    this.input.emit(event)
  }

  handleInputIconClick() {
    this.iconClick.emit();
    this.inputElem.nativeElement.focus();
  }


}
