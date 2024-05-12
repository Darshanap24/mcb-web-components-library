import { Component, Input, OnInit, EventEmitter } from '@angular/core';
import {
  DomSanitizer
} from '@angular/platform-browser';

type Size = 'small' | 'medium' | 'large';
type Variant = 'icon' | 'image' | 'initials';

@Component({
  selector: 'dsm-avatars',
  templateUrl: './avatars.component.html',
  styleUrls: ['./avatars.component.scss']
})
export class AvatarsComponent implements OnInit {
  @Input() size: Size;
  @Input() variant: Variant;
  @Input() first_name: string;
  @Input() last_name: string;
  @Input() imageUrls: any = [];

  sanitizedImg: any;
  constructor(private domSanitizer: DomSanitizer) { }

  ngOnInit() {
  }

  ngOnChanges() {
    this.sanitizedImg = this.domSanitizer.bypassSecurityTrustUrl(this.imageUrls[0]);
  }

  getInitials() {
    var first_letter = "";
    var second_letter = "";
    if (this.first_name) {
      first_letter = this.first_name.substring(0, 1);
    }
    if (this.last_name) {
      second_letter = this.last_name.substring(0, 1);
    }

    return (first_letter + second_letter);
  }

}
