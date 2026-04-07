import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginService } from './login.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TestService {
  private baseUrl = environment.apiBaseUrl + '/test';
  private username = ''; // Default credentials, can be configured
  private password = '';

  constructor(
    private http: HttpClient,
    private loginService: LoginService
  ) {
    // Observar cambios en las credenciales del LoginService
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

  // GET /api/test/hello - Teste simples
  getHello(): Observable<any> {
    return this.http.get(`${this.baseUrl}/hello`, {
      headers: this.getAuthHeaders(),
    });
  }

  // GET /api/test/health - Health check
  getHealth(): Observable<any> {
    return this.http.get(`${this.baseUrl}/health`, {
      headers: this.getAuthHeaders(),
    });
  }

  // GET /api/test/info - Informações da aplicação
  getInfo(): Observable<any> {
    return this.http.get(`${this.baseUrl}/info`, {
      headers: this.getAuthHeaders(),
    });
  }

  // GET /api/test/echo - Echo test
  getEcho(): Observable<any> {
    return this.http.get(`${this.baseUrl}/echo`, {
      headers: this.getAuthHeaders(),
    });
  }

  // POST /api/test/validate - Validar valor
  validateValue(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/validate`, data, {
      headers: this.getAuthHeaders(),
    });
  }

  // Method to set credentials if needed
  setCredentials(username: string, password: string): void {
    this.username = username;
    this.password = password;
  }
}
