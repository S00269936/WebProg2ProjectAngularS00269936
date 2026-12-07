import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { Admin, RegisterAdminDto } from './models/admin';


  @Injectable({
  providedIn: 'root',
})
export class AuthCustomService {

  private readonly apiUrl = 'http://localhost:5050/api/v1/auth';
   // this should be read from an env variable we will leave it for now.

  private http = inject(HttpClient);

  
  addUser(admin: RegisterAdminDto): Observable<Admin> {
    return this.http.post<Admin>(`${this.apiUrl}/register`, admin);
    //used gpt for this, add user was working fine before however on the 2nd attempt it then gave me a 404 error
  }

}
