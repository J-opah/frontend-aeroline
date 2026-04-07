import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private loginService: LoginService,
    private router: Router,
  ) {}

  canActivate(): boolean {
    const credentials = this.loginService.getCurrentCredentials();

    // Verificar que username y password estén presentes y no vacíos
    if (
      credentials.username &&
      credentials.password &&
      credentials.username.trim() !== '' &&
      credentials.password.trim() !== ''
    ) {
      return true;
    }

    // Si no hay credenciales válidas, redirigir al login
    this.router.navigate(['/']);
    return false;
  }
}
