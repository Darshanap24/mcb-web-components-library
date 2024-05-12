import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

type EmptyState = 'small' | 'medium'

interface Action {
  title: string;
  onClick: () => void;
}
@Component({
  selector: 'dsm-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss']
})
export class EmptyStateComponent implements OnInit {
  @Input() title = 'Something went wrong!';
  @Input() description = 'We are trying to fix the problem, it may take some time.';
  @Input() action: Action = { title: 'Back to Homepage', onClick: () => { } };
  @Input() state: EmptyState = 'small';
  @Input() errorImage: any;

  @Input() showBackButton: boolean;

  sanitizedImg: any;

  constructor(private domSanitizer: DomSanitizer) { }

  ngOnInit(): void {
  }

  ngOnChanges() {
    if (this.state == 'small') {
      this.sanitizedImg = this.domSanitizer.bypassSecurityTrustUrl('assets/images/empty_state.svg');
    } else if (this.state == 'medium') {
      this.sanitizedImg = this.domSanitizer.bypassSecurityTrustUrl('assets/images/empty_state_ayo.svg');
    }

    this.errorImage = this.sanitizedImg
  }
}
