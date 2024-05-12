import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  ViewChild
} from '@angular/core';

@Component({
  selector: 'dsm-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnChanges {
  items: any;
  toggleMenu: boolean = false;
  showSearchInput: boolean;

  @Input() appName: string;
  @Input() logo: string;
  @Input() user: any = {};
  @Input() navigation: any;
  @Input() identifier = 'id';
  @Input() showUserMenu: boolean;
  @Input() showBadge: boolean;
  @Input() showPosition: boolean;
  @Input() showSearch: boolean;
  @Output() onClick = new EventEmitter<any>();
  @Output() onMouseOver = new EventEmitter<any>();
  @Output() onMouseOut = new EventEmitter<any>();
  @ViewChild('search') searchInput: ElementRef;
  first_name: any;
  last_name: any;

  constructor() {}

  ngOnInit(): void {}

  ngOnChanges() {
    if (this.navigation) {
      this.items = [...this.navigation];
    } else {
      this.items = [];
    }

    if (this.user) {
      let splitName = this.user.name.split(' ');
      this.first_name = splitName[0];
      this.last_name = splitName[1];
    }
  }

  handleNavClick(option) {
    this.items.forEach(item => {
      if (item[this.identifier] === option[this.identifier]) {
        item.active = true;
      } else {
        item.active = false;
      }
    });
    // option.onClick(option);
    this.toggleMenu = false;
    this.onClick.emit(option);
  }

  handleMouseOverNav(option) {
    this.onMouseOver.emit(option);
  }

  handleMouseOutNav(option) {
    this.onMouseOut.emit(option);
  }

  toggleSideMenu() {
    this.toggleMenu = !this.toggleMenu;
    this.showSearchInput = false;
  }

  toggleSearch() {
    this.showSearchInput = !this.showSearchInput;
    if (this.showSearchInput) {
      this.searchInput.nativeElement.focus();
    }
  }
}
