import { Component, OnInit, Input, OnChanges, Output, EventEmitter } from '@angular/core';

interface AnatomySettings {
  logo: string;
  applicationName: string;
  user?: any;
  navigation?: any[];
  showSearch?: boolean;
  showCalendar?: boolean;
  showNotification?: boolean;
  showUserMenu?: boolean;
}

interface AnatomySettings {
  logo: string;
  applicationName: string;
  user?: any;
  navigation?: any[];
  showSearch?: boolean;
  showCalendar?: boolean;
  showNotification?: boolean;
  showUserMenu?: boolean;
}

@Component({
  selector: 'dsm-anatomy',
  templateUrl: './anatomy.component.html',
  styleUrls: ['./anatomy.component.scss']
})
export class AnatomyComponent implements OnInit, OnChanges {
  @Input() settings: AnatomySettings;
  @Output() activeMenu = new EventEmitter<any>();

  constructor() {

    this.settings = {
      logo: '',
      applicationName: '',
      user: {
        name: 'test user',
        designation: "designation",
        image: ["assets/images/avatar-image-32px-2x.png"]
      },
    }
  }

  ngOnInit(): void {
  }

  ngOnChanges() {
  }

  getActiveMenu(event) {
    console.log(event)
    this.activeMenu.emit(event)
  }

}
