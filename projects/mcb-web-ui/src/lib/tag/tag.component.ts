import { Component, Input, OnInit, Output, EventEmitter, OnChanges } from '@angular/core';

@Component({
  selector: 'dsm-tag',
  templateUrl: './tag.component.html',
  styleUrls: ['./tag.component.scss']
})
export class TagComponent implements OnInit, OnChanges {
  @Input() text = 'Hello';
  @Input() isSelected = false;
  @Output() toggleSelect = new EventEmitter<any>();

  isTagSelected;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(): void {
    this.isTagSelected = this.isSelected;
  }

  toggleTagSelection() {
    this.isTagSelected = !this.isTagSelected;
    this.toggleSelect.emit({ text: this.text, isSelected: this.isTagSelected });
  }

}
