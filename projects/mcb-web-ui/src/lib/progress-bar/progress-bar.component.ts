import { Component, Input, OnInit, OnChanges, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'dsm-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.scss']
})
export class ProgressBarComponent implements OnInit, OnChanges {
  @Input() percent: number;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges() {
  }

  getStatus() {
    if (this.percent <= 100) {
      return this.percent;
    } else {
      return 0;
    }
  }

}
