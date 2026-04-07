import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  protected username: string = '';
  protected password: string = '';

  constructor(private loginService: LoginService) {}

  onLogin(): void {
    if (this.username && this.password) {
      this.loginService.loginAndRedirect(this.username, this.password);
    }
  }
}
