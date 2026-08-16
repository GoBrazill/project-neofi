import { Component } from '@angular/core';
import { GoogleApi, userInfo } from '../../services/google-api';

@Component({
  selector: 'app-header-oauth2',
  imports: [],
  templateUrl: './header-oauth2.html',
  styleUrl: './header-oauth2.scss',
})
export class HeaderOauth2 {
  isModalOpen = false

  printLocalStorage = () => {
    console.log(localStorage.getItem);
  }

  toggleModal = () => {
    this.isModalOpen = !this.isModalOpen
  }

  userInfo?: userInfo | null

  constructor(private readonly googleApi: GoogleApi) {
    googleApi.userProfileSubject.subscribe(info => {
      this.userInfo = info
    })

  }

  login() {
    this.googleApi.login()
  }

  isLoggedIn(): boolean {
    return this.googleApi.isLoggedIn()
  }

  signOut() {
    this.googleApi.signOut()
  }
}
