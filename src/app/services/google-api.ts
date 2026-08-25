import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc'
import { BehaviorSubject } from 'rxjs';
import { UserInfo } from '../interfaces/user-info';

const oAtuhConfig: AuthConfig = {
    issuer: 'https://accounts.google.com',
    strictDiscoveryDocumentValidation: false,
    redirectUri: window.location.origin,
    clientId: '445215379874-vlqc7ledl25t4ejvhr11ms85eq6i3j1o.apps.googleusercontent.com',
    scope: 'openid profile email'
}


@Injectable({
    providedIn: 'root',
})
export class GoogleApi {

    userProfileSubject = new BehaviorSubject<UserInfo | null>(null)
    
    constructor(private readonly oAuthService: OAuthService, private ngZone: NgZone, private router: Router) {
        oAuthService.configure(oAtuhConfig)
        oAuthService.loadDiscoveryDocument().then(() => {
            oAuthService.tryLoginImplicitFlow().then(() => {
                if (oAuthService.hasValidAccessToken()) {
                    oAuthService.loadUserProfile().then((userProfile) => {
                        
                        let userString = JSON.stringify(userProfile) 
                        this.userProfileSubject.next(userProfile as UserInfo)
                        localStorage.setItem('google token', userString)
                        console.log(userString);
                        
                        this.isLoggedIn()
                        this.ngZone.run(() => {
                            this.router.navigate(['logged-in'])
                        })
                    })
                }

            })
        })
    }
    getLocalStorage() {
        return localStorage.getItem('google token')
    }
    
    isLoggedIn(): boolean {
        if(this.getLocalStorage() && this.oAuthService.hasValidAccessToken()) {
            return true
        } 

        return false
    }

    login() {
        this.oAuthService.initLoginFlow()
    }

    signOut() {
        localStorage.clear()
        this.oAuthService.logOut()

        this.ngZone.run(() => {
            this.router.navigate([''])
        })
    }

}
