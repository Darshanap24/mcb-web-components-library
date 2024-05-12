import { Component, Input, OnChanges, OnInit, Output, EventEmitter } from '@angular/core';

type Size = 'small' | 'medium' | 'large';
type ButtonVariant = 'confirm' | 'primary' | 'secondary' | 'link';
type Types = 'button' | 'submit';
type Disabled = true | false;

@Component({
  selector: 'dsm-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent implements OnInit, OnChanges {
  @Input() className?: string;
  @Input() variant: ButtonVariant = 'confirm';
  @Input() size: Size = 'medium';
  @Input() type: Types = 'button';
  @Input() href?: string;
  @Input() disabled: boolean = false;
  @Input() fullWidth = false;
  @Output() handleClick = new EventEmitter<any>();

  styles: any = {};

  constructor() { }

  ngOnInit(): void {
  }

  btnClick(event: any) {
    this.handleClick.emit(event);
  }

  ngOnChanges(): void {
    if (this.href) {
      this.variant = 'link';
    }
  }

  isLinkButton() {
    return !!this.href || this.variant === 'link';
  }

}
