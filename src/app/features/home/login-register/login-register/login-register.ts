import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-login-register',
  imports: [RouterLink, MatButtonModule, MatCardModule],
  templateUrl: './login-register.html',
  styleUrl: './login-register.scss',
})
export class LoginRegister {}