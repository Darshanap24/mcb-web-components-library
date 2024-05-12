import { Component, Input, Output, OnInit, EventEmitter } from '@angular/core';

interface Column {
  name: string;
  selector: string;
  sortable: boolean;
  width: string;
  cell?: any;
}

@Component({
  selector: 'dsm-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent implements OnInit {

  @Output() rowClick = new EventEmitter<any>();

  constructor() { }

  @Input()
  data: any[] = [];
  @Input()
  columns: Column[] = [];

  ngOnInit(): void {
  }

  onClick(row: any) {
    this.rowClick.emit(row);
  }

}
