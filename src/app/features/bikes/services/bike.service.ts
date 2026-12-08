import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bike, CreateBikeDto } from '../models/bike.model';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class BikeService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUri}/bikes`;

  getBikes(): Observable<Bike[]> {
    return this.http.get<Bike[]>(this.apiUrl);
  }
  getBikebyId(id: string): Observable<Bike> {
    return this.http.get<Bike>(`${this.apiUrl}/${id}`);
  }
  addBike(bike: CreateBikeDto): Observable<Bike> {
    return this.http.post<Bike>(this.apiUrl, bike);
  }
  updateBike(id: string, bike: CreateBikeDto): Observable<Bike> {
    return this.http.put<Bike>(`${this.apiUrl}/${id}`, bike);
  }
  deleteBike(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
//Errors are now handled in the interceptors