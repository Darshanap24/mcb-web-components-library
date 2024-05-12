import { InputBaseComponent } from './../input-base/input-base.component';
import { Component, Input, OnInit, ViewChild, ElementRef, OnChanges, Output, EventEmitter, HostListener } from '@angular/core';
import { AbstractControl, FormControl, FormsModule, Validators } from '@angular/forms';


type IconPositions = 'start' | 'end';

@Component({
  selector: 'dsm-textarea',
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss']
})
export class TextareaComponent extends InputBaseComponent implements OnInit {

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
  @Input() position: IconPositions = 'start';
  @Input() rows: number = 3;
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
  }

  ngOnInit(): void {
  }

  ngOnChanges() {
    this.errorMessage = []
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!(validator?.required);
  }

  handleTextChange(event) {
    this.change.emit(event);
  }

  handleTextKeyUp(event) {
    this.keyUp.emit(event);
  }

  handleTextKeyDown(event) {
    this.keyDown.emit(event);
  }

  handleTextFocus(event) {
    this.focus.emit(event);
  }

  handleTextBlur(event) {
    this.blur.emit(event);
    this.errorMessage = this.getErrors(this.control, this.customErrorMessage)
  }

  handleOnInput(event) {
    this.input.emit(event)
  }

  handleTextIconClick() {
    this.iconClick.emit();
    this.inputElem.nativeElement.focus();
  }

}
