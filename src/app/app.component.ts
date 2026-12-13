import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginserviceService } from './services/loginservice.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angularbasic';

  constructor(private loginservice: LoginserviceService) { }

  isloggedin() {
    return this.loginservice.isAuthenticatedd();
  }

  toggleLogin() {
    this.loginservice.toggleLogin();
  }
}
