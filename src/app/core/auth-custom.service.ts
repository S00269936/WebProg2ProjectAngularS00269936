import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { Admin, RegisterAdminDto } from './models/admin';


  @Injectable({
  providedIn: 'root',
})
export class AuthCustomService {

  private readonly apiUrl = 'http://localhost:5050/api/v1/register'; // this should be read from an env variable we will leave it for now.

  private http = inject(HttpClient);

  
  addUser(user: RegisterAdminDto): Observable<Admin> {
    return this.http.post<Admin>(this.apiUrl, user);
  }

}
