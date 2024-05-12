import { Component, Input, OnInit } from '@angular/core';

type SpinnerSize = 'large' | 'medium' | 'small';

@Component({
  selector: 'dsm-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit {

  @Input() size: SpinnerSize = 'large'

  constructor() { }

  ngOnInit(): void {
  }

}
