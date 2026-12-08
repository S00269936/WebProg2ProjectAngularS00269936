import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthCustomService } from '../../../../core/auth-custom.service';
import { RegisterAdminDto } from '../../../../core/models/admin';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { notBlank } from '../../../../shared/validators/not-blank.validators';
import { passwordMatch } from '../../../../shared/validators/password-match.validator';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule,
    MatInputModule, MatCardModule, MatProgressBarModule, MatIconModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthCustomService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  saving = signal(false);
  saveError = signal<string | null>(null);
  hidePassword = signal(true);
  hideConfirmPassword = signal(true);

  registerForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, notBlank]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]] //user must confirm password to ensure they typed correct
  }, { validators: passwordMatch }); //plugging in the passwordMatch validator to the form group

  onSubmit(): void {
    if (this.registerForm.invalid) return;
    const { name, email, password } = this.registerForm.getRawValue();
    const newUser: RegisterAdminDto = { name, email, password };
    this.saving.set(true);
    this.saveError.set(null);
    this.authService.addUser(newUser).subscribe({
      next: (response) => {
        this.snackBar.open(`${newUser.name} registered successfully`, 'Close', { duration: 10000 });
        console.log('User registered successfully');
        this.saving.set(false);
        this.router.navigate(['/home']); //redirect to home page after successful registration
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);
      }
    });
  }
}