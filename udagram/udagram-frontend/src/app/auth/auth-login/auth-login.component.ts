import { Component, OnInit, inject, ChangeDetectionStrategy } from '@angular/core';
import { Validators, FormBuilder, FormGroup, FormControl } from '@angular/forms';

import { ModalController } from '@ionic/angular/lazy';

import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-auth-login',
  templateUrl: './auth-login.component.html',
  styleUrls: ['./auth-login.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager
})
export class AuthLoginComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private auth = inject(AuthService);
  private modalController = inject(ModalController);

  loginForm: FormGroup;
  error: string;

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      password: new FormControl('', Validators.required),
      email: new FormControl('', Validators.compose([
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')
      ]))
    });
  }

  async onSubmit($event) {
    $event.preventDefault();

    if (!this.loginForm.valid) { return; }

    this.auth.login(
        this.loginForm.controls.email.value,
        this.loginForm.controls.password.value)
      .then(() => {
        this.modalController.dismiss();
      })
      .catch((e) => {
        this.error = e.statusText;
        throw e;
      });
    }
}
