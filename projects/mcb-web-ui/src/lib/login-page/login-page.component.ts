import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'dsm-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {

  @Input() coverImage;
  @Input() logo;
  @Input() title: string;
  @Input() description: string;
  @Input() copyright: string;
  @Input() formGroupInstance: FormGroup;
  @Output() submitForm = new EventEmitter<any>();
  @Input() userName: String;
  @Input() password: String;
  @Input() forgotPasswordPageLink: String = '#';
  @Input() showForgotPassword: boolean;
  position: String = 'end';

  constructor(public fb: FormBuilder) {
    if (this.formGroupInstance == null || this.formGroupInstance == undefined) {
      this.formGroupInstance = this.fb.group({
        userName: new FormControl(this.userName, { validators: [Validators.required] }),
        password: new FormControl(this.password, { validators: [Validators.required] }),
      });
    } else {
      this.formGroupInstance = this.fb.group({
        userName: new FormControl('', [Validators.required]),
        password: new FormControl('', [Validators.required])
      })
    }
  }

  ngOnInit() {

  }

  handleLogin(formData) {
    this.submitForm.emit(formData);
  }

  enableLoginBtn() {
    return this.formGroupInstance.valid;
  }
}
