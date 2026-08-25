import { Component, NgZone, signal } from '@angular/core';
import { GoogleApi } from '../../services/google-api';
import { RouterLink } from "@angular/router";
import { UserInfo } from '../../interfaces/user-info';

@Component({
  selector: 'app-header-oauth2',
  imports: [RouterLink],
  templateUrl: './header-oauth2.html',
  styleUrl: './header-oauth2.scss',
})
export class HeaderOauth2 {

  userInfo = signal<UserInfo | null>(null)

  constructor(private readonly googleApi: GoogleApi, private readonly ngZone: NgZone) {
    const cachedUser = localStorage.getItem('google token')
    if (cachedUser) {
      this.userInfo.set(JSON.parse(cachedUser))
    }

    googleApi.userProfileSubject.subscribe(info => {
      ngZone.run(() => {
        this.userInfo.set(info)
      })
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

  getLocalStorage() {
    alert(this.googleApi.getLocalStorage())
  }

  isModalOpen = false

  toggleModal = () => {
    this.isModalOpen = !this.isModalOpen
  }
}
