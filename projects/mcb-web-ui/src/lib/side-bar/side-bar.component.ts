import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  Renderer2,
  ViewChild
} from '@angular/core';
import * as _ from 'lodash';
import { style } from '@angular/animations';

@Component({
  selector: 'dsm-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss']
})
export class SideBarComponent implements OnInit, AfterViewInit {
  items: any;
  toggleMenu: boolean = false;
  showSearchInput: boolean;
  collapsed: boolean;
  imgSrc: string;
  @Input() appName: string;
  @Input() logo: string;
  @Input() user: any = {};
  @Input() navigation: any;
  @Input() identifier = 'id';
  @Input() showUserMenu: boolean;
  @Input() showSearch: boolean = true;
  @Input() showIcons: boolean;
  @Output() onClick = new EventEmitter<any>();
  @Output() onMouseOver = new EventEmitter<any>();
  @Output() onMouseOut = new EventEmitter<any>();
  @ViewChild('search') searchInput: ElementRef;
  @ViewChild('menuGroup') menuGroup: ElementRef;
  constructor(public cdr: ChangeDetectorRef, private renderer: Renderer2) {}

  ngOnInit(): void {}

  ngOnChanges() {
    if (this.navigation) {
      this.items = [...this.navigation];
    } else {
      this.items = [];
    }
  }

  ngAfterViewInit() {
    let styleSheet = document.styleSheets[0];
    let filteredItems: any = _.groupBy(this.items, 'groupId');
    if (filteredItems) {
      let arr = [];
      Object.keys(filteredItems).forEach((item, index) => {
        arr.push(filteredItems[item]);
      });

      if (arr) {
        arr.forEach((item, index) => {
          if (
            arr[index][arr[index].length - 1] &&
            index != arr[index].length - 1
          ) {
            styleSheet.insertRule(
              `.menu-group-${item[index].groupId}:last-child { border-bottom: 4px solid red; }`,
              styleSheet.cssRules.length
            );

            let refEl = document.getElementById(
              'menu-group-' + item[index].groupId
            );
            let groupElements = _.groupBy(
              refEl.parentNode.childNodes,
              (el: any, i) => {
                if (
                  el &&
                  el.id &&
                  el.id.split('menu-group-')[1] ===
                    item[index].groupId.toString()
                ) {
                  return item[index].groupId;
                }
              }
            );

            let obj = groupElements[item[index].groupId];
            let lastNode: HTMLElement = obj[obj.length - 1];
            lastNode.style.borderBottom = '1px solid #cbcbcb';
            lastNode.style.paddingBottom = '28px';
          }
        });
      }
    }
  }

  activateMenuItem(item) {
    if (item && (item.children || item.groupItems)) {
      this.toggleMenu = true;
      this.handleNavClick(item);
    } else {
      this.toggleMenu = false;
      if (item && !item.groupItems) {
        this.handleNavClick(item);
      }
    }
  }

  handleNavClick(option) {
    option.collapsed = !option.collapsed;
    if (!option.active) {
      let previousActive = this.items.find(ele => ele.active == true);
      let previousSubnavActive;

      if (previousActive && previousActive.children) {
        previousSubnavActive = previousActive.children.find(
          ele => ele.active == true
        );
      }

      if (!option.children) {
        this.items.find(ele => ele.id == option.id).active = true;
        this.items.find(ele => {
          if (previousActive && ele.id == previousActive.id) {
            ele.active = false;
          }
        });
        this.items.find(ele => {
          if (ele.children && previousSubnavActive) {
            ele.children.find(subEle => {
              if (subEle && subEle.id == previousSubnavActive.id) {
                subEle.active = false;
              }
            });
          }
        });
      } else {
        // this.items.find(ele => ele.id == option.id).active = true;
        this.items.find(ele => {
          if (previousActive && ele.id == previousActive.id) {
            ele.active = false;
          }
        });
        this.items.find(ele => {
          if (ele.children && previousSubnavActive) {
            ele.children.find(subEle => {
              if (subEle && subEle.id == previousSubnavActive.id) {
                subEle.active = false;
              }
            });
          }
        });
      }

      this.onClick.emit(option);
    }
  }

  handleSubNav(subItem: any, parentItem: any) {
    if (!subItem.active) {
      let previousActive = this.items.find(ele => ele.active == true);
      let previousSubnavActive;

      if (previousActive && previousActive.children) {
        previousSubnavActive = previousActive.children.find(
          ele => ele.active == true
        );
      }

      this.items.find(ele => ele.id == parentItem.id).active = true;
      parentItem.children.find(ele => ele.id == subItem.id).active = true;
      this.items.find(ele => {
        if (
          previousActive &&
          ele.id == previousActive.id &&
          previousActive.id != parentItem.id
        ) {
          ele.active = false;
        }
      });
      if (previousActive && previousActive.children && previousSubnavActive) {
        previousActive.children.find(subEle => {
          if (subEle && subEle.id == previousSubnavActive.id) {
            subEle.active = false;
          }
        });
      }

      this.onClick.emit(parentItem);
    }
  }

  handleMouseOverNav(option) {
    this.onMouseOver.emit(option);
  }

  handleMouseOutNav(option) {
    this.onMouseOut.emit(option);
  }

  toggleSideMenu() {
    this.toggleMenu = !this.toggleMenu;
  }

  toggleSearchBtn() {
    this.toggleMenu = true;
    this.cdr.detectChanges();
    this.searchInput.nativeElement.focus();
  }
}
