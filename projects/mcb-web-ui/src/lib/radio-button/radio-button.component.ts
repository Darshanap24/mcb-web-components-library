import { FormControl } from '@angular/forms';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'dsm-radio-button',
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss']
})
export class RadioButtonComponent implements OnInit {
  @Input() options = [];
  @Input() inline: boolean = false;
  @Input() name = 'Gender';
  @Input() value : string | object;
  @Output() onChange = new EventEmitter<any>();
  @Input() control: FormControl
  isRbChecked = false;

  constructor() {
   
   }

  ngOnInit(): void {
      if(this.value && typeof this.value == 'object') {
        this.control.setValue(this.value['title'])
      } else if (this.value && typeof this.value == 'string') {
        this.control.setValue(this.value)
      }
  }

  handleRbChange(event: any, option: any) {
    this.isRbChecked = event?.target?.checked;
    this.onChange.emit({ isChecked: this.isRbChecked, name: this.name, control: this.control, id: option.id, title: option.title, disabled: option.disabled ? option.disabled : false });
  }

}
