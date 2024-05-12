import { Component, Input, OnInit, Output, EventEmitter, OnChanges } from '@angular/core';

type Variants = 'info' | 'warning' | 'success' | 'danger';

@Component({
  selector: 'dsm-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent implements OnInit, OnChanges {
  @Input() variant: Variants = 'info';
  @Input() title: string;
  @Input() showLink: boolean;
  @Input() link: string;
  @Input() description: string;
  @Output() onClose = new EventEmitter<any>();
  alertIcon: string;
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges() {
    if (this.variant == 'info') {
      this.alertIcon = 'assets/icons/info_two_tone.svg'
    } else if (this.variant == 'warning') {
      this.alertIcon = 'assets/icons/warning_two_tone.svg'
    } else if (this.variant == 'success') {
      this.alertIcon = 'assets/icons/success_two_tone.svg'
    } else if (this.variant == 'danger') {
      this.alertIcon = 'assets/icons/danger_two_tone.svg'
    }
  }

  closeAlert() {
    this.onClose.emit();
  }
}
