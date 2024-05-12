import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

type LabelPositions = 'before' | 'after'

@Component({
  selector: 'dsm-switch',
  templateUrl: './switch.component.html',
  styleUrls: ['./switch.component.scss']
})
export class SwitchComponent implements OnInit {
  @Input() id: string;
  @Input() labelPosition: LabelPositions;
  @Input() label: string;
  @Input() checked: boolean;
  @Input() disabled: boolean;
  @Output() onChange = new EventEmitter<any>();
  uniqId: string;

  constructor() {
  }

  ngOnInit() {
    this.checked = false;
  }


  ngOnChanges() {
    this.uniqId = this.id || this.label.replace(/ /g, '-') + new Date().getTime();
    this.onChange.emit({ label: this.label, checked: this.checked, id: this.uniqId });
  }

  toggleSwitch() {
    this.checked = !this.checked
    this.onChange.emit({ label: this.label, checked: this.checked, id: this.uniqId });
  }

}
