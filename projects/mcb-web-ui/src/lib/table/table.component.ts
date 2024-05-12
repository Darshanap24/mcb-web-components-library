import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'dsm-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {
  @Input() tableHeaderList: any = [{}];
  @Input() tableRowList: any = [{}];
  @Input() tableVisibleColumnKeysList: any = [];
  @Output() tableActionButton = new EventEmitter<any>();

  constructor() {}

  ngOnInit(): void {
    this.filterApiResponseKeys();
  }

  filterApiResponseKeys() {
    this.tableRowList = this.tableRowList.map((e: any) => {
      return Object.keys(e)
        .filter(key => this.tableVisibleColumnKeysList.includes(key))
        .reduce((cur, key) => {
          return Object.assign(cur, { [key]: e[key] });
        }, {});
    });
  }
}
