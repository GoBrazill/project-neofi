import { Component } from '@angular/core';
import { GoogleApi, userInfo } from '../../services/google-api';

@Component({
  selector: 'app-logged-in-page',
  imports: [],
  templateUrl: './logged-in-page.html',
  styleUrl: './logged-in-page.scss',
})
export class LoggedInPage {
  userInfo?: userInfo | null

  constructor (private googleApi : GoogleApi) {
    googleApi.userProfileSubject.subscribe(info => {
      this.userInfo = info
    })
  }

}
