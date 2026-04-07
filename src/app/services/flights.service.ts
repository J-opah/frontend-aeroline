import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Flight } from '../pages/home/home.component';
import { LoginService } from './login.service';

@Injectable({
  providedIn: 'root',
})
export class FlightsService {
  private baseUrl = `${environment.apiBaseUrl}/flights`;
  private username = ''; // Default credentials, can be configured
  private password = '';

  constructor(
    private http: HttpClient,
    private loginService: LoginService
  ) {
    this.loginService.credentials$.subscribe((credentials) => {
      if (credentials.username && credentials.password) {
        this.username = credentials.username;
        this.password = credentials.password;
      }
    });
  }

  private getAuthHeaders(): HttpHeaders {
    const auth = btoa(`${this.username}:${this.password}`);
    return new HttpHeaders({
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json',
    });
  }

  createFlight(flight: any): Observable<Flight> {
    return this.http.post<Flight>(this.baseUrl, flight, { headers: this.getAuthHeaders() });
  }

  getFlights(): Observable<Flight[]> {
    return this.http.get<Flight[]>(this.baseUrl, { headers: this.getAuthHeaders() });
  }

  getFlightById(id: number): Observable<Flight> {
    return this.http.get<Flight>(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  updateFlight(id: number, flight: Flight): Observable<Flight> {
    return this.http.put<Flight>(`${this.baseUrl}/${id}`, flight, { headers: this.getAuthHeaders() });
  }

  deleteFlight(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}
