import { Component, Input, OnInit, ViewChild, ElementRef, OnChanges, Output, EventEmitter, HostListener } from '@angular/core';
import { AbstractControl, FormControl, FormsModule, Validators } from '@angular/forms';


type IconPositions = 'start' | 'end';

@Component({
  selector: 'dsm-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {

  @Input() helpText = '';
  @Input() placeholder: string = "Type here";
  @Input() disabled = false;
  @Input() showInfoIcon: boolean;
  @Input() className = '';
  @Input() formControlName: string;
  @ViewChild('inputElem') inputElem: ElementRef;
  @Input() control: FormControl;

  @Output() change = new EventEmitter<any>();
  @Output() keyUp = new EventEmitter<any>();
  @Output() keyDown = new EventEmitter<any>();
  @Output() focus = new EventEmitter<any>();
  @Output() blur = new EventEmitter<any>();
  required = false;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges() {
    const validator = this.control?.validator?.({} as AbstractControl);
    this.required = !!(validator?.required);
  }

  handleSrchChange(event) {
    this.change.emit(event);
  }

  handleSrchKeyUp(event) {
    this.keyUp.emit(event);
  }

  handleSrchKeyDown(event) {
    this.keyDown.emit(event);
  }

  handleSrchFocus(event) {
    this.focus.emit(event);
  }

  handleSrchBlur(event) {
    this.blur.emit(event);
    return event.preventDefault();
  }

}
