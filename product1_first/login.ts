import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-login',

  imports: [
    ReactiveFormsModule,
    RouterLink,
    HighlightDirective
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'
})
export class Login implements OnInit {

  private authService =
    inject(AuthService);

  private router =
    inject(Router);

  loginForm = new FormGroup({

    userName: new FormControl(
      '',
      [Validators.required]
    ),

    password: new FormControl(
      '',
      [Validators.required]
    )

  });

  submitting = false;
  errorMessage = '';

  ngOnInit(): void {

    // If already logged in, skip straight to the dashboard
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }

  }

  submit(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.submitting = true;

    const userName = this.loginForm.value.userName ?? '';
    const password = this.loginForm.value.password ?? '';

    const success = this.authService.login(userName, password);

    this.submitting = false;

    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage =
        'Invalid username or password. Please register first.';
    }

  }

}
