import { FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'dsm-credit-card-details',
  templateUrl: './credit-card-details.component.html',
  styleUrls: ['./credit-card-details.component.scss']
})
export class CreditCardDetailsComponent implements OnInit {
  formControl: FormControl

  constructor() {
    this.formControl = new FormControl('', [Validators.required])
  }

  ngOnInit(): void {
  }

}
