import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  OnChanges
} from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'dsm-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss']
})
export class CheckboxComponent implements OnInit, OnChanges {
  @Input() id = '';
  @Input() text = '';
  @Input() checked: boolean;
  @Input() disabled: boolean;
  @Input() name: string = '';
  @Output() onChange = new EventEmitter<any>();
  @Input() control: FormControl;

  isCbChecked = false;

  // Helpful when we use checkbox as a group or
  // In case of multiple select checkboxes
  uniqId = '';
  required: boolean;

  constructor() {
    if (this.control) {
      const validator = this.control?.validator?.({} as AbstractControl);
      this.required = !!validator?.required;
    }
  }

  ngOnInit(): void {}

  ngOnChanges() {
    this.isCbChecked = this.checked;
    this.uniqId =
      this.id || this.text.replace(/ /g, '-') + new Date().getTime();
    if (this.control) {
      const validator = this.control?.validator?.({} as AbstractControl);
      this.required = !!validator?.required;
      if (this.disabled) {
        this.control.disable({ onlySelf: true });
      } else {
        this.control.enable({ onlySelf: true });
      }
    }
  }

  cbChange(event: any, text: string) {
    this.isCbChecked = event?.target?.checked;
    this.onChange.emit({
      text,
      isChecked: this.isCbChecked,
      id: this.uniqId,
      disabled: this.disabled,
      control: this.control
    });
  }
}
