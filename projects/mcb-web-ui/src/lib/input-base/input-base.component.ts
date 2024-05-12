import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'dsm-input-base',
  template: '',
})
export class InputBaseComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  getErrors(control, customErrorMsg) {
    let errorMessage = []
    if (control.invalid && control.errors.pattern) {
      errorMessage.push("Pattern Invalid!!")
    }

    if (control.invalid && control.errors.required) {
      errorMessage.push("Required!!")
    }

    if (control.invalid && control.errors.minlength && control.errors.minlength.actualLength < control.errors.minlength.requiredLength) {
      errorMessage.push(`Minimum length should be ` + control.errors.minlength.requiredLength + `!!`)
    }

    if (control.invalid && control.errors.maxlength && control.errors.maxlength.actualLength > control.errors.maxlength.requiredLength) {
      errorMessage.push(`Maximum length should be ` + control.errors.maxlength.requiredLength + ` !!`)
    }

    if(control.invalid && !control.errors.required && !control.errors.pattern && !control.errors.minlength && !control.errors.maxlength && customErrorMsg) {
      errorMessage.push(customErrorMsg)
    }

    return errorMessage
  }

}
