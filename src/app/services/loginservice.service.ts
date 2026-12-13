import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginserviceService {

  isAuthenticated = false;

  isAuthenticatedd() {
    return this.isAuthenticated
  }
  toggleLogin() {
    this.isAuthenticated = !this.isAuthenticated;
  }
  isloggedin() {
    return this.isAuthenticatedd();
  }
}
