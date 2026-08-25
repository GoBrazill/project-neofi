import { Component, signal } from '@angular/core';
import { GoogleApi } from '../../services/google-api';
import { UserInfo } from '../../interfaces/user-info';

@Component({
  selector: 'app-logged-in-page',
  imports: [],
  templateUrl: './logged-in-page.html',
  styleUrl: './logged-in-page.scss',
})
export class LoggedInPage {
  userInfo = signal<UserInfo | null>(null)

  constructor(private readonly googleApi: GoogleApi) {
    const cachedUser = localStorage.getItem('google token')
    if (cachedUser) {
      this.userInfo.set(JSON.parse(cachedUser))
    }

    googleApi.userProfileSubject.subscribe(info => {
      this.userInfo.set(info)
    })
  }

}
