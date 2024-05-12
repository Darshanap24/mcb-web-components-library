import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  OnChanges,
  ContentChildren,
  TemplateRef,
  QueryList,
  AfterContentInit,
  AfterContentChecked
} from '@angular/core';

import { TabItemComponent } from './tab-item.component';
import { Observable, delay, map, startWith } from 'rxjs';
import { indexOf } from 'lodash';

@Component({
  selector: 'dsm-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['./tab.component.scss']
})
export class TabComponent implements AfterContentInit, AfterContentChecked {
  @Output() onClick = new EventEmitter<any>();
  @Output() activateTab = new EventEmitter<any>();
  @Input() currentActiveTab: any;

  disableTabForward: boolean = false;
  disableTabBackward: boolean = true;

  @ContentChildren(TabItemComponent)
  tabs: QueryList<TabItemComponent>;

  tabItems$: Observable<TabItemComponent[]>;

  activeTab: TabItemComponent;

  constructor() {}

  ngAfterContentInit(): void {
    this.tabItems$ = this.tabs.changes
      .pipe(startWith(''))
      .pipe(delay(0))
      .pipe(map(() => this.tabs.toArray()));
  }

  ngAfterContentChecked() {
    if (!this.activeTab) {
      Promise.resolve().then(() => {
        this.activeTab = this.tabs.first;
      });
    }
  }

  selectTab(tabItem: TabItemComponent) {
    if (this.activeTab === tabItem) {
      return;
    }

    if (this.activeTab) {
      this.activeTab.isActive = false;
    }

    this.activeTab = tabItem;

    tabItem.isActive = true;
    this.onClick.emit(tabItem);
    this.activateTab.emit(tabItem);
  }

  nextTab() {
    let item = this.tabs.toArray();
    this.activeTab = item[indexOf(item, this.activeTab, 0) + 1];
    this.onClick.emit(this.activeTab);
    this.activateTab.emit(this.activeTab);

    if (this.activeTab == this.tabs.last) {
      this.disableTabForward = true;
    } else {
      this.disableTabBackward = false;
    }
  }

  previousTab() {
    let item = this.tabs.toArray();
    this.activeTab = item[indexOf(item, this.activeTab, 0) - 1];
    this.onClick.emit(this.activeTab);
    this.activateTab.emit(this.activeTab);
    if (this.activeTab == this.tabs.first) {
      this.disableTabBackward = true;
    } else {
      this.disableTabForward = false;
    }
  }
}
