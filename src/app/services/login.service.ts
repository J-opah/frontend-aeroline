import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiUrl = environment.apiBaseUrl + '/login';
  private currentUsername = '';
  private currentPassword = '';

  // BehaviorSubject para emitir cambios en las credenciales
  private credentialsSubject = new BehaviorSubject<{
    username: string;
    password: string;
  }>({
    username: '',
    password: '',
  });

  public credentials$ = this.credentialsSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(username: string, password: string): Observable<any> {
    const credentials = { username, password };
    return this.http.post(this.apiUrl, credentials);
  }

  loginAndRedirect(username: string, password: string): void {
    this.login(username, password).subscribe({
      next: (response) => {
        // Verificar que la respuesta tenga status 200 OK
        // Nota: HttpClient automáticamente lanza error para status >= 400,
        // pero podemos verificar el status si está disponible en la respuesta
        if (response && (response.status === 200 || response.status === undefined)) {
          // Login exitoso, guardar credenciales y redirigir a home
          this.currentUsername = username;
          this.currentPassword = password;
          this.credentialsSubject.next({ username, password });
          this.router.navigate(['/home']);
        } else {
          // Status no es 200, redirigir a not-found
          console.error('Login fallido - status no válido:', response?.status);
          this.router.navigate(['/not-found']);
        }
      },
      error: (error) => {
        // Manejar error de login - redirigir a not-found
        console.error('Error en login:', error);
        this.router.navigate(['/not-found']);
      },
    });
  }

  // Método para obtener las credenciales actuales
  getCurrentCredentials(): { username: string; password: string } {
    return {
      username: this.currentUsername,
      password: this.currentPassword,
    };
  }
}
