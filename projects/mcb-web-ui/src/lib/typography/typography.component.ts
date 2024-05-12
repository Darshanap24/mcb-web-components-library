import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

type Color = 'black' | 'white' | 'support' | 'disabled';
type TypeVariants = 'hero' | 'h1' | 'h2' | 'h3' | 'body1' | 'body2' | 'caption' | 'subheader' | 'subtitle' | 'smallText';
@Component({
  selector: 'dsm-typography',
  templateUrl: './typography.component.html',
  styleUrls: ['./typography.component.scss']
})
export class TypographyComponent implements OnInit {

  @Input() variant: TypeVariants = 'body1';
  @Input() fontWeight = 'normal';
  @Input() fontFamily: string;
  @Input() align = '';
  @Input() color: Color = 'black';
  // TODO: change default display to 'initial'
  @Input() display = 'initial';
  @Input() uppercase: boolean;
  @Input() textColor: string;

  constructor() { }

  ngOnInit() {
  }
}
