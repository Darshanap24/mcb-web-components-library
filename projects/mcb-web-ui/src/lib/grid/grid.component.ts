import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'dsm-grid',
  templateUrl: './grid.component.html',
  styleUrls: ['./grid.component.scss']
})
export class GridComponent implements OnInit {
  @Input() noMargin: boolean;
  @Input() className: string = '';
  @Input() columnSize: number = 6;
  calculatedGrids: any;

  constructor() {
    document.documentElement.style.setProperty(
      '--col-size',
      this.columnSize.toString()
    );
  }

  ngOnInit(): void {}
}
