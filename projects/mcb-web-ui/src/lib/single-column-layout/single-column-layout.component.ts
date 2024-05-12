import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

interface LayoutSettings {
  logo: string;
  applicationName: string;
  user?: any;
  navigation?: any[];
  showSearch?: boolean;
  showUserMenu?: boolean;
  identifier: string;
  showBadge: boolean;
  footerType: string;
  showPosition: boolean;
}

@Component({
  selector: 'dsm-single-column-layout',
  templateUrl: './single-column-layout.component.html',
  styleUrls: ['./single-column-layout.component.scss']
})
export class SingleColumnLayoutComponent implements OnInit {
  @Input() title: string = '';
  @Input() subtitle: string;
  @Input() image: string = '';
  @Input() showCoverImage: any;
  @Input() backNavHandler: boolean;
  @Input() secondaryButton: boolean;
  @Input() primaryButton: boolean;
  @Input() confirmButton: boolean;
  @Input() disableButton: boolean;
  @Input() secondaryBtnLabel: string = 'Cancel';
  @Input() primaryBtnLabel: string = 'Continue';
  @Input() confirmBtnLabel: string = 'Confirm';
  @Output() cancelClicked = new EventEmitter<any>();
  @Output() confirmClicked = new EventEmitter<any>();
  @Output() navigateBack = new EventEmitter<any>();
  @Input() settings: LayoutSettings = {
    logo: 'assets/icons/logo-mcb-icon-default.svg',
    applicationName: 'Single Column',
    showUserMenu: false,
    showSearch: false,
    identifier: 'id',
    showBadge: false,
    navigation: [],
    footerType: 'copyrights',
    showPosition: false
  };
  @Input() showHeader: boolean = true;
  @Input() showFooter: boolean = true;
  constructor() {}

  ngOnInit(): void {}

  goToBackPage(event) {
    this.navigateBack.emit(event);
  }

  cancel(event) {
    this.cancelClicked.emit(event);
  }

  confirm(event) {
    this.confirmClicked.emit(event);
  }
}
