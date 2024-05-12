import { Component, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'dsm-progress-with-percentage',
  templateUrl: './progress-with-percentage.component.html',
  styleUrls: ['./progress-with-percentage.component.scss']
})
export class ProgressWithPercentageComponent implements OnInit {
  @Input() percent: number;

  constructor() { }

  ngOnInit(): void {
  }

  getStatus() {
    if (this.percent <= 100) {
      return this.percent;
    } else {
      return 0;
    }
  }

}
